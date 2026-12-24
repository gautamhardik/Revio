"""Tests for the API: triage rules, domain safeguard, model loading and request limits."""
import shutil

import pytest
from fastapi.testclient import TestClient

import index as revio

PREDICT = "/api/v1/revio/predict"
BATCH = "/api/v1/revio/batch"
PRAISE = "Wonderful dinner, friendly staff and delicious food. We loved it!"
COMPLAINT = "Terrible, awful, disgusting food. The worst dinner ever."


@pytest.fixture
def client():
    return TestClient(revio.app)


@pytest.fixture
def broken_artifacts(tmp_path, monkeypatch):
    """A writable copy of the model folder with an empty model cache."""
    folder = tmp_path / "artifacts"
    shutil.copytree(revio.ARTIFACTS_DIR, folder)
    monkeypatch.setattr(revio, "ARTIFACTS_DIR", folder)
    monkeypatch.setattr(revio, "_models", {})
    return folder


# --- Triage -----------------------------------------------------------------

@pytest.mark.parametrize("probability, validated, status, needs_human", [
    (0.0, True, "Negative", True),
    (0.3999, True, "Negative", True),
    (0.40, True, "Ambiguity", True),
    (0.55, True, "Ambiguity", True),
    (0.60, True, "Ambiguity", True),
    (0.6001, True, "LOW PRIORITY", False),
    (1.0, True, "LOW PRIORITY", False),
    (0.6001, False, "Requires Human Verification", True),
    (0.3999, False, "Negative", True),
])
def test_triage_rules_and_boundaries(probability, validated, status, needs_human):
    result, human = revio.triage(probability, "Restaurants", validated)
    assert status in result
    assert human is needs_human


def test_praise_and_complaint_are_routed_differently(client):
    praise = client.post(PREDICT, json={"text": PRAISE}).json()
    assert (praise["display_sentiment"], praise["needs_human_review"]) == ("Positive", False)
    complaint = client.post(PREDICT, json={"text": COMPLAINT}).json()
    assert (complaint["display_sentiment"], complaint["needs_human_review"]) == ("Negative", True)


def test_corridor_is_displayed_as_mixed(client):
    text = "Cozy cafe with good coffee, but it was noisy and the parking was expensive."
    body = client.post(PREDICT, json={"text": text}).json()
    assert 0.40 <= body["positive_probability"] <= 0.60
    assert body["display_sentiment"] == "Mixed"
    assert body["needs_human_review"] is True


def test_reported_threshold_belongs_to_the_model_that_scored(client):
    for version, threshold in (("champion", 0.48), ("candidate", 0.55)):
        body = client.post(PREDICT, json={"text": PRAISE, "model_version": version}).json()
        assert body["decision_threshold"] == threshold


# --- Domain safeguard ---------------------------------------------------------

@pytest.mark.parametrize("text", [
    "Great crypto wallet, the blockchain transfer was smooth and wonderful!",
    "Amazing oil change and engine repair, best mechanics, wonderful service.",
    "My mobile network came back quickly, telecom support was wonderful and amazing.",
    "Wonderful agent refunded the unauthorized charges, great and friendly.",
])
def test_out_of_domain_praise_is_never_auto_approved(client, text):
    body = client.post(PREDICT, json={"text": text, "domain": "restaurant"}).json()
    assert body["positive_probability"] > 0.60, "the example must reach the domain rule"
    assert body["domain_validated"] is False
    assert body["needs_human_review"] is True


@pytest.mark.parametrize("text", [
    "I lost my wallet and the hotel staff returned it.",
    "The server was kind and the router into the garden was lovely.",
    "The decaptivating view was great.",
])
def test_ordinary_reviews_are_not_flagged(text):
    assert revio.detect_domain_safeguard(text)[1] is True


@pytest.mark.parametrize("label, validated", [
    ("restaurant", True), ("Restaurants & Cafes", True), ("Hotels and Hospitality", True),
    ("Food and Beverage", True), ("Café", True),
    ("local_service", True), ("travel_tourism", True), (None, True), ("  ", True),
    ("telecommunications", False), ("customer support", False), ("travel insurance", False),
    ("service", False), ("123", False),
])
def test_client_domain_labels(label, validated):
    assert revio.detect_domain_safeguard("Lovely evening.", label)[1] is validated


# --- Attribution ----------------------------------------------------------------

def test_cues_match_the_model_arithmetic_and_do_not_overlap(client):
    body = client.post(PREDICT, json={"text": COMPLAINT}).json()
    cues = body["word_contributions"]
    assert 0 < len(cues) <= 8
    model = revio.load_model("candidate")
    row = model.features.transform([COMPLAINT]).tocsr()[0]
    exact = {
        str(model.feature_names[j]).partition("__")[2].strip(): round(float(v * model.classifier.coef_[0][j]), 4)
        for j, v in zip(row.indices, row.data)
        if str(model.feature_names[j]).startswith("word__")
    }
    for cue in cues:
        if cue["ngram_type"] == "word":
            assert cue["weight"] == exact[cue["term"]]
        assert (cue["weight"] > 0) == (cue["polarity"] == "Positive")
    fragments = [c["term"] for c in cues if c["ngram_type"] == "char"]
    words = [c["term"] for c in cues if c["ngram_type"] == "word"]
    assert not any(f in w for f in fragments for w in words)


# --- Batch ------------------------------------------------------------------------

def test_batch_keeps_one_result_per_input_in_order(client):
    reviews = [PRAISE, "   ", COMPLAINT, ""]
    body = client.post(BATCH, json={"reviews": reviews}).json()
    assert body["count"] == 4
    assert [r["text"] for r in body["reviews"]] == reviews
    assert [r["display_sentiment"] for r in body["reviews"]] == ["Positive", "Mixed", "Negative", "Mixed"]
    assert body["reviews"][1]["needs_human_review"] is True


def test_batch_and_single_scoring_agree(client):
    batch = client.post(BATCH, json={"reviews": [PRAISE, COMPLAINT]}).json()["reviews"]
    for text, from_batch in zip([PRAISE, COMPLAINT], batch):
        single = client.post(PREDICT, json={"text": text}).json()
        single.pop("latency_ms"), from_batch.pop("latency_ms")
        assert single == from_batch


def test_batch_applies_domains(client):
    body = client.post(BATCH, json={"reviews": [PRAISE, PRAISE], "domains": ["hotel", "telecommunications"]}).json()
    assert [r["needs_human_review"] for r in body["reviews"]] == [False, True]


@pytest.mark.parametrize("payload, status", [
    ({"reviews": ["ok"] * 101}, 400),
    ({"reviews": ["a" * 100_001]}, 413),
    ({"reviews": ["a" * 99_000] * 11}, 413),
    ({"reviews": ["ok"], "domains": ["hotel", "bar"]}, 422),
    ({"reviews": [None]}, 422),
    ({}, 422),
])
def test_batch_rejects_bad_requests(client, payload, status):
    assert client.post(BATCH, json=payload).status_code == status


def test_empty_batch(client):
    assert client.post(BATCH, json={"reviews": []}).json() == {"count": 0, "reviews": []}


# --- Single request validation ------------------------------------------------------

@pytest.mark.parametrize("payload, status", [
    ({"text": "a" * 100_001}, 422),
    ({"text": None}, 422),
    ({}, 422),
    ({"text": "ok", "model_version": "bert"}, 400),
])
def test_predict_rejects_bad_requests(client, payload, status):
    assert client.post(PREDICT, json=payload).status_code == status


@pytest.mark.parametrize("text", ["", "   ", "\u200b", "🍕🍕🍕", "Crème brûlée était délicieuse", "<script>alert(1)</script>", "\x00"])
def test_unusual_text_is_handled(client, text):
    response = client.post(PREDICT, json={"text": text})
    assert response.status_code == 200
    assert response.json()["text"] == text


def test_lone_surrogate_does_not_crash(client):
    response = client.post(PREDICT, content=b'{"text": "bad \\ud800 text"}', headers={"Content-Type": "application/json"})
    assert response.status_code < 500


# --- Model loading and health -----------------------------------------------------------

@pytest.mark.parametrize("damage", ["corrupt", "missing", "lfs_pointer", "no_metadata"])
def test_unusable_model_gives_503_everywhere(client, broken_artifacts, damage):
    model = broken_artifacts / "yelp_word_char_lr_candidate.joblib"
    if damage == "corrupt":
        model.write_bytes(model.read_bytes()[:-10] + b"0123456789")
    elif damage == "missing":
        model.unlink()
    elif damage == "lfs_pointer":
        model.write_text("version https://git-lfs.github.com/spec/v1\noid sha256:0\nsize 1\n")
    else:
        (broken_artifacts / "yelp_word_char_lr_candidate.metadata.json").unlink()

    response = client.post(PREDICT, json={"text": PRAISE})
    assert response.status_code == 503
    assert str(broken_artifacts) not in response.text
    assert client.get("/api/v1/health").status_code == 503
    models = client.get("/api/v1/revio/models").json()
    assert (models["candidate_available"], models["champion_available"]) == (False, True)


def test_misconfigured_active_model_is_a_server_error(client, monkeypatch):
    monkeypatch.setenv("REVIO_ACTIVE_MODEL", "typo")
    assert client.post(PREDICT, json={"text": PRAISE}).status_code == 503
    assert client.get("/health").status_code == 503


def test_active_model_can_be_switched(client, monkeypatch):
    monkeypatch.setenv("REVIO_ACTIVE_MODEL", "champion")
    assert client.post(PREDICT, json={"text": PRAISE}).json()["model_version"] == "yelp_word_char_lr"
    monkeypatch.delenv("REVIO_ACTIVE_MODEL")
    assert client.post(PREDICT, json={"text": PRAISE}).json()["model_version"] == "yelp_word_char_lr_optimized"


def test_health_is_healthy_with_the_shipped_model(client):
    body = client.get("/api/v1/health").json()
    assert body["status"] == "healthy"
    assert body["active_model"] == "yelp_word_char_lr_optimized"


def test_models_load_without_version_warnings(recwarn):
    revio._read_model("candidate")
    revio._read_model("champion")
    assert not [w for w in recwarn if "InconsistentVersion" in type(w.message).__name__]


def test_other_origins_get_no_cors_access(client):
    headers = {"Origin": "https://evil.example", "Access-Control-Request-Method": "POST"}
    response = client.options(PREDICT, headers=headers)
    assert "access-control-allow-origin" not in response.headers
    assert "access-control-allow-credentials" not in response.headers
