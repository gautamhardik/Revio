"""Checks that generated and published content agrees with the model and the code."""
import json
import re
import subprocess
import sys
from pathlib import Path

import index as revio

ROOT = Path(__file__).resolve().parents[1]


def test_demo_reviews_are_current():
    sys.path.insert(0, str(ROOT / "scripts"))
    import build_demo_reviews

    current = build_demo_reviews.TARGET.read_text(encoding="utf-8")
    assert current == build_demo_reviews.build(), "run python scripts/build_demo_reviews.py"


def test_results_file_describes_the_shipped_models():
    results = json.loads((ROOT / "evaluation" / "results.json").read_text(encoding="utf-8"))
    for version, expected in results["models"].items():
        model = revio.load_model(version)
        assert (model.name, model.threshold, len(model.feature_names)) == (
            expected["model"], expected["threshold"], expected["n_features"])


def test_readme_figures_match_the_evaluation():
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    models = json.loads((ROOT / "evaluation" / "results.json").read_text(encoding="utf-8"))["models"]
    for version in ("candidate", "champion"):
        row = next(line for line in readme.splitlines() if line.startswith("|") and f"`{version}`" in line)
        for key in ("negative_recall", "negative_precision", "positive_recall", "accuracy", "macro_f1", "negatives_auto_approved"):
            assert f"{models[version][key] * 100:.2f}%" in row, f"{version}: {key}"


def test_local_links_in_the_readme_exist():
    readme = (ROOT / "README.md").read_text(encoding="utf-8")
    links = re.findall(r"\]\(([^)#\s]+)\)", readme) + re.findall(r'src="([^"]+)"', readme)
    links = [link for link in links if "://" not in link]
    assert links
    assert not [link for link in links if not (ROOT / link).exists()]


def test_environment_files_are_not_tracked():
    tracked = subprocess.run(["git", "ls-files"], cwd=ROOT, capture_output=True, text=True, check=True).stdout.split()
    assert not [path for path in tracked if Path(path).name == ".env"]
