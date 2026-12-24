"""
Scores both shipped models on the held-out Yelp test sample and writes results.json,
which is the source for every accuracy figure in the README and the Model Lab.

    pip install -r requirements.txt datasets
    python evaluation/evaluate.py

The sample is 3,000 reviews (1,500 per class) from the official test split of
fancyzhx/yelp_polarity. It is rebuilt with the seed used in the original study, so no
review text is stored in this repository.
"""
import argparse
import hashlib
import json
import sys
from pathlib import Path

import numpy as np

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "api"))
import index as revio  # noqa: E402

DATASET = "fancyzhx/yelp_polarity"
SEED = 43
PER_CLASS = 1_500


def build_test_sample():
    from datasets import load_dataset

    rows = load_dataset(DATASET, split="test", streaming=True).shuffle(seed=SEED, buffer_size=100_000)
    by_label, seen = {0: [], 1: []}, set()
    for row in rows:
        text = row["text"].strip()
        if len(text) < 10 or text in seen:
            continue
        seen.add(text)
        if len(by_label[row["label"]]) < PER_CLASS:
            by_label[row["label"]].append(text)
        if all(len(texts) == PER_CLASS for texts in by_label.values()):
            break
    return by_label[0] + by_label[1], np.array([0] * len(by_label[0]) + [1] * len(by_label[1]))


def fingerprint(texts):
    return hashlib.sha256("\n".join(sorted(texts)).encode("utf-8")).hexdigest()


def evaluate(version, texts, labels):
    model = revio.load_model(version)
    probability = model.classifier.predict_proba(model.features.transform(texts))[:, 1].round(4)
    predicted = probability >= model.threshold
    negative = labels == 0
    tn, fp = int((~predicted & negative).sum()), int((predicted & negative).sum())
    fn, tp = int((~predicted & ~negative).sum()), int((predicted & ~negative).sum())
    f1_positive, f1_negative = 2 * tp / (2 * tp + fp + fn), 2 * tn / (2 * tn + fp + fn)

    lanes = {"auto": 0, "negative": 0, "corridor": 0, "domain": 0}
    negatives_auto = 0
    for text, p, label in zip(texts, probability, labels):
        domain, validated = revio.detect_domain_safeguard(text)
        _, needs_human = revio.triage(float(p), domain, validated)
        if not needs_human:
            lanes["auto"] += 1
            negatives_auto += int(label == 0)
        elif p < revio.CORRIDOR_LOW:
            lanes["negative"] += 1
        elif p <= revio.CORRIDOR_HIGH:
            lanes["corridor"] += 1
        else:
            lanes["domain"] += 1

    bins = np.minimum((probability * 10).astype(int), 9)
    calibration_error = sum(
        abs(labels[bins == b].mean() - probability[bins == b].mean()) * (bins == b).mean() for b in np.unique(bins)
    )
    return {
        "model": model.name,
        "threshold": model.threshold,
        "n_features": len(model.feature_names),
        "accuracy": round((tp + tn) / len(labels), 4),
        "macro_f1": round((f1_positive + f1_negative) / 2, 4),
        "negative_recall": round(tn / (tn + fp), 4),
        "negative_precision": round(tn / (tn + fn), 4),
        "positive_recall": round(tp / (tp + fn), 4),
        "positive_precision": round(tp / (tp + fp), 4),
        "confusion": {"tn": tn, "fp": fp, "fn": fn, "tp": tp},
        "expected_calibration_error": round(float(calibration_error), 4),
        "triage_share": {lane: round(count / len(labels), 4) for lane, count in lanes.items()},
        "negatives_auto_approved": round(negatives_auto / int(negative.sum()), 4),
        "negatives_above_0.85": round(float((probability[negative] > 0.85).mean()), 4),
        "share_above_0.85": round(float((probability > 0.85).mean()), 4),
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("--check", action="store_true", help="compare with results.json instead of writing it")
    args = parser.parse_args()

    texts, labels = build_test_sample()
    results = {
        "dataset": f"{DATASET}, official test split",
        "n_test": len(labels),
        "sample_sha256": fingerprint(texts),
        "models": {version: evaluate(version, texts, labels) for version in revio.MODEL_FILES},
    }
    path = Path(__file__).with_name("results.json")
    if args.check:
        same = json.loads(path.read_text(encoding="utf-8")) == results
        print("results.json matches" if same else "results.json is out of date")
        return 0 if same else 1
    path.write_text(json.dumps(results, indent=2) + "\n", encoding="utf-8")
    print(json.dumps(results["models"], indent=2))
    return 0


if __name__ == "__main__":
    sys.exit(main())
