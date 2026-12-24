"""
Revio API: sentiment scoring and triage for customer reviews.

Deployed as a single Vercel serverless function.
"""
import hashlib
import io
import json
import logging
import os
import re
import threading
import time
import unicodedata
from pathlib import Path
from typing import Any, Dict, List, NamedTuple, Optional, Tuple

import joblib
import numpy as np
from fastapi import FastAPI, HTTPException, Query
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, ConfigDict, Field

logger = logging.getLogger("revio")

SERVICE_VERSION = "1.1.0"

# ---------------------------------------------------------------------------
# 1. Configuration
# ---------------------------------------------------------------------------
ARTIFACTS_DIR = Path(__file__).resolve().parent / "artifacts"

MODEL_FILES = {
    "champion": "yelp_word_char_lr",
    "candidate": "yelp_word_char_lr_candidate",
}
DEFAULT_MODEL = "candidate"

MAX_REVIEW_CHARS = 100_000
MAX_BATCH_REVIEWS = 100
MAX_BATCH_CHARS = 1_000_000
MAX_CUES = 8

# Triage corridor. Both ends belong to the corridor.
CORRIDOR_LOW = 0.40
CORRIDOR_HIGH = 0.60

# The site calls the API from its own origin, so cross-origin access is only needed for
# local development. Set REVIO_ALLOWED_ORIGINS (comma separated) to allow other sites.
DEFAULT_ALLOWED_ORIGINS = "http://localhost:3000,http://127.0.0.1:3000"


def allowed_origins() -> List[str]:
    raw = os.getenv("REVIO_ALLOWED_ORIGINS", DEFAULT_ALLOWED_ORIGINS)
    return [origin.strip() for origin in raw.split(",") if origin.strip()]


# ---------------------------------------------------------------------------
# 2. Domain safeguard
# ---------------------------------------------------------------------------
VALIDATED_DOMAINS = {
    "restaurant", "dining", "food", "beverage", "drink", "cafe", "coffee", "bistro", "bar", "pub", "bakery",
    "hotel", "hospitality", "stay", "lodging", "motel", "resort", "hostel", "inn", "spa",
    "travel", "tourism", "facilities", "facility", "local", "general",
}
# Words that may accompany a validated domain without changing what it means.
DOMAIN_FILLER_WORDS = {"and", "the", "service", "business", "review", "customer", "experience"}

# Phrases that show a review is about something the model was not evaluated on.
# Matched on word boundaries with an optional plural "s".
UNVALIDATED_DOMAIN_PHRASES = [
    # Billing and finance disputes
    r"billing dispute", r"unauthori[sz]ed (?:charge|fee)", r"hidden (?:charge|fee)", r"chargeback",
    r"overdraft fee", r"recurring charge", r"auto[- ]renewal", r"cancellation fee", r"fraud alert",
    r"wire transfer", r"disputed? transaction", r"billing department",
    # Call centres and ticketing
    r"phone tree", r"ivr loop", r"support ticket", r"ticket number", r"unresolved ticket",
    r"representative hung up", r"support hung up", r"customer support agent", r"tier 2 support",
    r"customer care rep(?:resentative)?", r"automated phone system", r"cancel(?:led|ed)? (?:my )?subscription",
    r"on hold for (?:over |more than |about |nearly )?(?:an|\d+|two|three|four|several) (?:hour|minute)",
    r"hold time was",
    # Telecom, IT and software
    r"router firmware", r"broadband", r"modem", r"mobile network", r"telecom", r"account locked",
    r"password reset", r"api key", r"software bug", r"server error", r"api downtime", r"firmware update",
    r"sdk crash", r"database timeout", r"sim card", r"data cap", r"roaming charge",
    # Parcel delivery
    r"lost in transit", r"rma number",
    # Cryptocurrency
    r"crypto", r"cryptocurrency", r"cryptocurrencies", r"blockchain", r"bitcoin", r"token transfer", r"gas fee",
    # Vehicle repair
    r"brake pad", r"oil change", r"engine repair", r"tire rotation", r"auto repair",
    r"transmission (?:fluid|repair|rebuild|shop)",
]
_UNVALIDATED_RE = re.compile(r"\b(?:" + "|".join(UNVALIDATED_DOMAIN_PHRASES) + r")s?\b")


def _is_validated_label(label: str) -> bool:
    """True only if every meaningful word in a client-supplied label is a validated domain."""
    # Fold accents, so that "Café" is read as "cafe".
    plain = unicodedata.normalize("NFKD", label).encode("ascii", "ignore").decode()
    words = re.findall(r"[a-z]+", plain.lower())
    meaningful = [w for w in words if w not in DOMAIN_FILLER_WORDS and w.rstrip("s") not in DOMAIN_FILLER_WORDS]
    return bool(meaningful) and all(
        w in VALIDATED_DOMAINS or (w.endswith("s") and w[:-1] in VALIDATED_DOMAINS) for w in meaningful
    )


def detect_domain_safeguard(text: str, explicit_domain: Optional[str] = None) -> Tuple[str, bool]:
    """
    Returns (domain label, validated?). Evidence in the text always wins over the label the
    client sent, and an unknown label counts as not validated.

    Known limit: this is a phrase list. Out-of-domain text that uses none of the phrases passes.
    """
    label = (explicit_domain or "").strip()
    if _UNVALIDATED_RE.search((text or "").lower()):
        note = f" (Conflicting with client '{label}')" if label and _is_validated_label(label) else ""
        return f"Outside validated domains{note}", False
    if label:
        if _is_validated_label(label):
            return label, True
        return f"Unvalidated Domain: '{label}'", False
    return "Restaurants & Local Services", True


# ---------------------------------------------------------------------------
# 3. Model loading
# ---------------------------------------------------------------------------
class ModelUnavailable(RuntimeError):
    """The requested model cannot be served. Never triggers a fallback to another model."""


class LoadedModel(NamedTuple):
    features: Any
    classifier: Any
    feature_names: Any
    threshold: float
    name: str


_models: Dict[str, LoadedModel] = {}
_load_lock = threading.Lock()


def _read_model(version: str) -> LoadedModel:
    stem = MODEL_FILES[version]
    model_path = ARTIFACTS_DIR / f"{stem}.joblib"
    meta_path = ARTIFACTS_DIR / f"{stem}.metadata.json"
    try:
        meta = json.loads(meta_path.read_text(encoding="utf-8"))
        payload = model_path.read_bytes()
        # Unpickling runs whatever the file contains, so check it is the expected file first.
        # This also catches truncated files and unresolved Git LFS pointers.
        digest = hashlib.sha256(payload).hexdigest()
        if digest != meta["sha256"]:
            raise ModelUnavailable(f"{model_path.name} does not match the SHA-256 in its metadata")
        pipeline = joblib.load(io.BytesIO(payload))
        features = pipeline.named_steps["features"]
        return LoadedModel(
            features=features,
            classifier=pipeline.named_steps["classifier"],
            feature_names=features.get_feature_names_out(),
            threshold=float(meta["decision_threshold"]),
            name=meta["model_name"],
        )
    except ModelUnavailable:
        raise
    except Exception as exc:
        raise ModelUnavailable(f"{model_path.name} could not be loaded: {exc!r}") from exc


def load_model(version: str) -> LoadedModel:
    """Returns the cached model, loading it on first use."""
    if version not in _models:
        with _load_lock:
            if version not in _models:
                _models[version] = _read_model(version)
    return _models[version]


def active_model_version() -> str:
    version = os.getenv("REVIO_ACTIVE_MODEL", DEFAULT_MODEL).lower().strip()
    if version not in MODEL_FILES:
        raise ModelUnavailable(f"REVIO_ACTIVE_MODEL is '{version}'; expected one of {sorted(MODEL_FILES)}")
    return version


def get_revio_model(version: Optional[str] = None) -> LoadedModel:
    """Resolves and loads a model for a request, translating failures to HTTP errors."""
    requested = version.lower().strip() if version else None
    if requested is not None and requested not in MODEL_FILES:
        raise HTTPException(
            status_code=400,
            detail="Invalid model version. Allowed versions are 'champion' or 'candidate'.",
        )
    try:
        return load_model(requested or active_model_version())
    except ModelUnavailable as exc:
        logger.error("Model unavailable: %s", exc)
        raise HTTPException(
            status_code=503,
            detail="The requested model is not available. No other model is used in its place.",
        ) from exc


# ---------------------------------------------------------------------------
# 4. Schemas
# ---------------------------------------------------------------------------
class ApiModel(BaseModel):
    # Allow field names that start with "model_".
    model_config = ConfigDict(protected_namespaces=())


class RevioPredictRequest(ApiModel):
    text: str = Field(..., max_length=MAX_REVIEW_CHARS, description="Customer review text")
    model_version: Optional[str] = Field(None, max_length=20, description="'champion' or 'candidate'")
    domain: Optional[str] = Field(None, max_length=100, description="Optional domain label")


class ContributionCue(ApiModel):
    term: str = Field(..., description="N-gram that influenced the score")
    weight: float = Field(..., description="Log-odds contribution: TF-IDF value times coefficient")
    polarity: str = Field(..., description="'Positive' if weight > 0, else 'Negative'")
    ngram_type: str = Field(..., description="'word', or 'char' for a fragment of letters")


class RevioPredictResponse(ApiModel):
    text: str
    sentiment: str = Field(..., description="Binary label at the decision threshold")
    display_sentiment: str = Field(..., description="'Mixed' inside the 0.40-0.60 corridor, else the label")
    positive_probability: float
    decision_threshold: float
    triage_status: str
    needs_human_review: bool
    word_contributions: List[ContributionCue]
    model_version: str
    latency_ms: float
    domain: str
    domain_validated: bool


class BatchRevioRequest(ApiModel):
    reviews: List[str] = Field(..., description=f"Up to {MAX_BATCH_REVIEWS} reviews")
    domains: Optional[List[Optional[str]]] = Field(None, description="Optional domain label for each review")
    model_version: Optional[str] = Field(None, max_length=20)


class BatchRevioResponse(ApiModel):
    count: int
    reviews: List[RevioPredictResponse]


class ModelAuditInfo(ApiModel):
    active_default: str
    champion_available: bool
    candidate_available: bool
    candidate_threshold: Optional[float]
    champion_threshold: Optional[float]


# ---------------------------------------------------------------------------
# 5. Scoring and triage
# ---------------------------------------------------------------------------
def triage(probability: float, domain: str, domain_validated: bool) -> Tuple[str, bool]:
    """Returns (status, needs human review). The first matching rule wins."""
    if CORRIDOR_LOW <= probability <= CORRIDOR_HIGH:
        return "ESCALATE (Ambiguity / Low Confidence)", True
    if probability < CORRIDOR_LOW:
        return "ESCALATE (Negative / High Risk)", True
    if domain_validated:
        return "LOW PRIORITY / NO HUMAN REVIEW REQUIRED", False
    return f"ESCALATE ({domain} - Requires Human Verification)", True


def _overlaps(term: str, kind: str, other: str, other_kind: str) -> bool:
    if kind == "word" and other_kind == "word":
        return f" {term} " in f" {other} " or f" {other} " in f" {term} "
    return term in other or other in term


def top_cues(model: LoadedModel, row: Any) -> List[ContributionCue]:
    """The largest contributions to the log-odds, skipping n-grams that overlap a larger one."""
    weights = row.data * model.classifier.coef_[0][row.indices]
    cues: List[ContributionCue] = []
    chosen: List[Tuple[str, str]] = []
    for position in np.argsort(-np.abs(weights), kind="stable"):
        kind, _, raw = str(model.feature_names[row.indices[position]]).partition("__")
        term = raw.strip()
        weight = float(weights[position])
        if len(term) < 3 or weight == 0 or any(_overlaps(term, kind, t, k) for t, k in chosen):
            continue
        # Fragments that span words or punctuation ("ery d", "ing.") tell a reader nothing.
        if kind == "char" and not term.isalpha():
            continue
        chosen.append((term, kind))
        cues.append(ContributionCue(
            term=term,
            weight=round(weight, 4),
            polarity="Positive" if weight > 0 else "Negative",
            ngram_type=kind,
        ))
        if len(cues) == MAX_CUES:
            break
    return cues


def score_reviews(
    texts: List[str], domains: List[Optional[str]], version: Optional[str]
) -> List[RevioPredictResponse]:
    """Scores reviews together. The result has one entry per input, in the same order."""
    started = time.perf_counter()
    model = get_revio_model(version)
    cleaned = [text.strip() for text in texts]
    scored = [i for i, text in enumerate(cleaned) if text]

    matrix, probabilities = None, []
    if scored:
        matrix = model.features.transform([cleaned[i] for i in scored]).tocsr()
        probabilities = model.classifier.predict_proba(matrix)[:, 1]
    row_of = {index: row for row, index in enumerate(scored)}

    results: List[RevioPredictResponse] = []
    for i, text in enumerate(texts):
        if i not in row_of:
            results.append(RevioPredictResponse(
                text=text, sentiment="Mixed", display_sentiment="Mixed", positive_probability=0.5,
                decision_threshold=model.threshold, triage_status="ESCALATE (Empty / Low Confidence)",
                needs_human_review=True, word_contributions=[], model_version=model.name,
                latency_ms=0.0, domain="Unknown", domain_validated=False,
            ))
            continue
        # Round before applying the rules, so the reported number always explains the decision.
        probability = round(float(probabilities[row_of[i]]), 4)
        domain, validated = detect_domain_safeguard(cleaned[i], domains[i])
        status, needs_human = triage(probability, domain, validated)
        label = "Positive" if probability >= model.threshold else "Negative"
        results.append(RevioPredictResponse(
            text=text,
            sentiment=label,
            display_sentiment="Mixed" if CORRIDOR_LOW <= probability <= CORRIDOR_HIGH else label,
            positive_probability=probability,
            decision_threshold=model.threshold,
            triage_status=status,
            needs_human_review=needs_human,
            word_contributions=top_cues(model, matrix[row_of[i]]),
            model_version=model.name,
            latency_ms=0.0,
            domain=domain,
            domain_validated=validated,
        ))

    # Average server-side time per review for this request.
    per_review = round((time.perf_counter() - started) * 1000 / max(len(texts), 1), 3)
    for result in results:
        result.latency_ms = per_review
    return results


# ---------------------------------------------------------------------------
# 6. Application and routes
# ---------------------------------------------------------------------------
app = FastAPI(
    title="Revio Customer Review Intelligence API",
    description="Stateless sentiment scoring and triage for customer reviews.",
    version=SERVICE_VERSION,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins(),
    allow_credentials=False,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)


@app.exception_handler(RequestValidationError)
def invalid_request(_request, error: RequestValidationError):
    """Like FastAPI's default, but without echoing the input (it can be large or not encodable)."""
    detail = [{"loc": item["loc"], "msg": item["msg"], "type": item["type"]} for item in error.errors()]
    return JSONResponse({"detail": detail}, status_code=422)


@app.get("/")
@app.get("/health")
@app.get("/api/v1/health")
def health_check():
    """Reports healthy only if the active model really loads; otherwise returns 503."""
    try:
        name = load_model(active_model_version()).name
    except ModelUnavailable as exc:
        logger.error("Health check failed: %s", exc)
        name = None
    body = {
        "status": "healthy" if name else "unavailable",
        "service": "Revio Review Intelligence API",
        "active_model": name,
        "version": SERVICE_VERSION,
    }
    return JSONResponse(body, status_code=200 if name else 503)


@app.get("/api/v1/revio/models", response_model=ModelAuditInfo)
def get_models_audit():
    """Reports which models can be served and the threshold each one uses."""
    thresholds: Dict[str, Optional[float]] = {}
    for version in MODEL_FILES:
        try:
            thresholds[version] = load_model(version).threshold
        except ModelUnavailable as exc:
            logger.error("Model unavailable: %s", exc)
            thresholds[version] = None
    return ModelAuditInfo(
        active_default=os.getenv("REVIO_ACTIVE_MODEL", DEFAULT_MODEL).lower().strip(),
        champion_available=thresholds["champion"] is not None,
        candidate_available=thresholds["candidate"] is not None,
        champion_threshold=thresholds["champion"],
        candidate_threshold=thresholds["candidate"],
    )


@app.post("/api/v1/revio/predict", response_model=RevioPredictResponse)
def predict_business_review(
    request: RevioPredictRequest,
    version: Optional[str] = Query(None, max_length=20, description="Overrides model_version"),
):
    """Scores one review and applies the triage rules."""
    return score_reviews([request.text], [request.domain], version or request.model_version)[0]


@app.post("/api/v1/revio/batch", response_model=BatchRevioResponse)
def predict_batch_reviews(request: BatchRevioRequest):
    """Scores up to 100 reviews. Entry i of the response always belongs to entry i of the request."""
    if len(request.reviews) > MAX_BATCH_REVIEWS:
        raise HTTPException(400, f"Batch exceeds maximum limit of {MAX_BATCH_REVIEWS} reviews per request.")
    if any(len(text) > MAX_REVIEW_CHARS for text in request.reviews):
        raise HTTPException(413, f"A review exceeds the limit of {MAX_REVIEW_CHARS} characters.")
    if sum(len(text) for text in request.reviews) > MAX_BATCH_CHARS:
        raise HTTPException(413, f"Batch exceeds the limit of {MAX_BATCH_CHARS} characters in total.")
    domains = request.domains if request.domains is not None else [None] * len(request.reviews)
    if len(domains) != len(request.reviews):
        raise HTTPException(422, "'domains' must have one entry per review.")
    if any(domain and len(domain) > 100 for domain in domains):
        raise HTTPException(422, "A domain label exceeds the limit of 100 characters.")
    results = score_reviews(request.reviews, domains, request.model_version)
    return BatchRevioResponse(count=len(results), reviews=results)


# Load the active model during cold start. A failure is logged here and reported by /health.
try:
    load_model(active_model_version())
except ModelUnavailable as startup_error:
    logger.error("Active model failed to load at startup: %s", startup_error)
