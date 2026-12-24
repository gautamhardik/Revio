# Project Chronicle — Revio

> **Last updated:** 2026-12-24 · **Status:** LIVE · **Headline result:** the 3D app is in production at https://revio-taupe.vercel.app
> **Full history:** the log of the earlier project (2026-10-29 to 2026-11-01) is `PROJECT_CHRONICLE.md` in commit `76a1c1b`

**How to read this file.** Sections 0–2 say where things stand now. Sections 3–7 describe the system and its results. Sections 8–11 are lessons and known issues. Section 13 is the session log. Sections 0–12 are edited in place.

---

## 0. Briefing (read this first)
- **Task:** score customer reviews, explain each score, and decide whether a person must read the review. Built for the Cynbit technical assessment.
- **Where we are:** the repaired API and the new 3D app went live on 2026-12-24 (pull request 1, commit `aa02f5a`). The unused older demo, the competition PDFs and other leftovers were removed.
- **What the system is:** a scikit-learn logistic regression trained by this project on Yelp reviews, behind a FastAPI serverless function, with a three.js app that shows the model's sum as a balance.
- **Main fact:** Vercel project `revio` deploys `main` of `gautamhardik/Revio`; every push to `main` goes live. It was linked to `gautamhardik/opine` by mistake from 2026-12-11 to 2026-12-24, which took the site down.
- **Next decision (owner):** where to publish the launch film; whether to add a rate limit to the API.
- **Rules you must not break:** §8, above all R1 (no invented numbers), R2 (no guessed scores) and R3 (scikit-learn version).

## 1. Project Overview
| Item | Value |
| :--- | :--- |
| Goal | Reduce reading time without missing complaints |
| Users | Customer-operations staff at restaurants and hotels |
| Success metric | Negative recall, and the share of negative reviews marked low priority (lower is better) |
| Constraints | Vercel serverless function, no database, no GPU |

## 2. Current State & Next Steps
1. **[P1]** Try the app on a real phone (only emulated so far) and adjust it.
2. **[P2]** Add a rate limit to the public API (Vercel firewall).
3. **[P2]** Decide where to publish the launch film (`demo/revio-launch.mp4`, kept out of Git: 189 MB).

## 3. Methodology — How the System Works Now
| Stage | What it does | Origin | File |
| :--- | :--- | :--- | :--- |
| Features | 40,000 word n-grams (1–3) + 25,000 character n-grams (3–5), sublinear TF-IDF | scikit-learn, trained by us | `api/artifacts/` |
| Score | Logistic regression (C = 6.0 for the candidate) | scikit-learn, trained by us | `api/index.py` |
| Triage | 0.40–0.60 ambiguous; below: negative; above: low priority unless the domain is unsupported | ours | `api/index.py` `triage()` |
| Domain safeguard | Phrase list on the text, then the client's label | ours | `api/index.py` `detect_domain_safeguard()` |
| Explanation | TF-IDF × coefficient, up to 8 non-overlapping terms | ours | `api/index.py` `top_cues()` |
| Site logic | CSV, dates, topics, export; filters, trays, storage (no page needed) | ours | `frontend/src/core.cjs`, `state.js` |
| 3D world | Crowd solver, balance, jar, trays, camera | ours, on three.js 0.188 (MIT) | `frontend/src/world/` |
| Places | Home, Weigh, Pour, Sort, Stack, Proof, settings | ours | `frontend/src/views/`, `main.js` |

## 4. Inputs
| Input | Location | Size | Notes |
| :--- | :--- | :--- | :--- |
| Yelp Review Polarity | Hugging Face `fancyzhx/yelp_polarity` | 9,600 train / 2,400 validation / 3,000 test | Balanced; no three-star reviews |
| Demo review texts | `scripts/demo_reviews_source.json` | 30 + 15 | Fictional |

## 5. Outputs & Artifacts
| Artifact | Location | Status |
| :--- | :--- | :--- |
| Candidate model | `api/artifacts/yelp_word_char_lr_candidate.joblib`, SHA-256 `3659a5ec…` | Default |
| Champion model | `api/artifacts/yelp_word_char_lr.joblib`, SHA-256 `653431d1…` | Rollback |
| Evaluation | `evaluation/results.json` | Current; reproduced from the public dataset |
| Demo data | `frontend/src/demo-reviews.js` | Generated from the candidate |
| Built site | `frontend/app.js`, `app.css` | Built by `npm run build`, committed; CI compares them with the source |
| Launch film | `demo/revio-launch.mp4`, captions `.srt`, sources in `demo/source/` | 3:33, 1080p60; ignored by Git and Vercel |
| Production site | `revio-taupe.vercel.app` | Live since 2026-12-24 |

## 6. Results Ledger
Same 3,000-review test sample for every row. Source: `evaluation/results.json`.

| ID | Date | Model | Accuracy | Negative recall | Positive recall | Negatives marked low priority |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| E1 | 2026-12-24 | champion, T = 0.48 | 92.47% | 92.33% | 92.60% | 3.87% |
| E2 | 2026-12-24 | candidate, T = 0.55 | 92.70% | 94.87% | 90.53% | 4.27% |

- Bi-LSTM on the repository's 5,000 IMDb test rows, Keras 3.16, T = 0.40: 82.7% accuracy (command output, 2026-12-24).
- Requests of 50 reviews: 1.65 s before the rewrite, 0.04 s after (one local measurement each).

## 7. Evaluation — What to Trust
- Trust `evaluation/results.json`. Its test sample shares no review with the training sample, and `python evaluation/evaluate.py` recreates it from the public dataset.
- The sample is half negative. Precision and workload in real use will differ.
- Not measured: TenantEase tickets, other languages, sarcasm, production latency.

## 8. Rules & Invariants
| # | Rule | Why |
| :--- | :--- | :--- |
| R1 | Every published figure comes from `evaluation/results.json` | The old site and README showed figures with no source; tests now compare them |
| R2 | If the API fails, show an error and save nothing | The old fallback guessed scores and marked unknown complaints "no human review required" |
| R3 | Keep scikit-learn at 1.7.2 until the models are retrained | The files were saved with it; production had pinned 1.5.1 |
| R4 | Update `sha256` in the metadata when a model file changes | The API refuses files that do not match |
| R5 | Never build event handlers or ids from uploaded values; escape all text | A CSV id column could once run code in the page. The policy in `vercel.json` now blocks inline scripts |
| R6 | Vercel deploys from `gautamhardik/Revio`; do not link the project to another repository | Doing so took the site down on 2026-12-11 |
| R7 | Never mix fictional and real reviews in one workspace | Exports and statistics would be wrong |

## 9. Dead Ends
| Approach | Result | Root cause | Rule |
| :--- | :--- | :--- | :--- |
| Downloading the model at run time when a Git LFS pointer is found | Removed | It ran an unverified download; model files are now ordinary Git files | R4 |
| Keyword guess when the API is unreachable | Removed | Looked like a model result | R2 |
| Older three-model comparison (IMDb logistic regression, Bi-LSTM, BERT, Express gateway, Docker) | Removed 2026-12-24 | The deployed app never used it; the `opine` repository holds a newer version | Recover from commit `76a1c1b` if needed |

## 10. Lessons
- A health check must load the model. The old one said "healthy" with a corrupt file.
- Status claims in documents go stale; the README no longer says "live" or counts tests.

## 11. Known Issues & Uncertainties
- The three competition PDFs were removed at the owner's request on 2026-12-24. Any copy already submitted still has wrong model figures: 93.66% / 92.44% for the candidate (measured: 94.87% / 92.70%), 91.42% / 90.88% for the champion (no source), 50,000 features (65,000), C = 1.0 (6.0).
- 3D speed with 2,500 characters on an Intel Arc laptop: 61 frames per second in every place when idle; Stack fell to 37 while other programs were busy (measured 2026-12-24). Resolution adapts.
- `backend/.env` was committed until 2026-12-24. It held placeholder values only; it remains in the Git history.

## 12. Environment & How to Run
See "Run it locally" in [`README.md`](../README.md). Python 3.12 or 3.13; Node.js 20 or later.

## 13. Session Log (newest first; keep ~10, older → archive)
### S-2026-12-24e — Launch
- **Intent:** go live, new README, remove leftovers (owner's request).
- **Changes:** `~` `README.md` (rewritten with moving pictures from the app); `+` `docs/images/`; `-` `api/artifacts/optimization_study_results.json`, `docs/chronicle_archive/` (both in the history at `76a1c1b`). `~` Sort: the third tray was cut off on phones with many reviews; fixed. The film was made before this fix and shows it for a few seconds in the phone scene.
- **Results:** GitHub workflow passed on the branch and on `main`. The Vercel preview was tested before merging. On the live site: ready in 1.6 s, one review and a 15-review sample scored, 300 reviews imported in 4.4 s, all places opened, phone size checked, `/revio.html` still works (browser script, 2026-12-24).
- **Not checked:** a real phone.

### S-2026-12-24d — Launch film
- **Intent:** a narrated film that shows every feature (owner's request).
- **Method:** the real app on a stepped clock, filmed frame by frame; narration by the local open model Chatterbox Turbo (its default voice); music and effects generated in Python from the events the app logs. The hotel reviews in it are made up; the test figures are from `evaluation/results.json`.
- **Changes:** `+` `demo/` (ignored by Git). `~` found while filming: main buttons were below the fold on 720p laptops, and certainty was rounded up to 100%; both fixed.
- **Results:** 213 s, 1920×1080, 60 fps, −14 LUFS. Final checks: 70 API/site tests, 29 frontend tests, 118 browser checks and an offline `vercel build` pass. 2,500 reviews import in 3.7 s.
- **Not checked:** a real phone, a real Vercel deployment, the workflow on GitHub.

### S-2026-12-24c — New 3D app
- **Intent:** replace the dashboard with an immersive app (owner's request).
- **Changes:** `+` `frontend/src/`, `build.mjs`, `fonts/`, `package.json`, `tests/frontend/app.test.js`; `-` `frontend/js/`, `frontend/css/`; `~` `index.html`, `vercel.json` (no inline scripts, no Google Fonts), workflow, `README.md`.
- **Idea:** "every word has weight": the balance shows the model's own sum (top terms + one block for the rest = log-odds). Proof reads `evaluation/results.json` at build time.
- **Results:** 29 frontend tests pass. A browser script covering every feature passes with the production security headers, also without WebGL. 2,500 reviews import in 8.0 s locally.
- **Final audit (independent review):** 16 more defects, all fixed. The largest: Stack by week crashed when no review had a date; an import that finished in another place did not show up there; the one-by-one cards were covered or clipped on small screens and did not keep the focus; no layout for phones held sideways or 200% zoom; counts missing without WebGL. The browser script now covers these at five screen sizes.
- **Problems found by tests:** tray seats overlapped; characters ran out of slots when 3,000 changed places; no result without WebGL. All fixed.

### S-2026-12-24b — Vercel relink and cleanup
- **Intent:** point Vercel at this repository; keep only files the project uses.
- **Changes:** Vercel project `revio` Git link `gautamhardik/opine` → `gautamhardik/Revio` (checked through the Vercel API; no deployment started). `-` `Deliverables/`, `backend/`, `ml_service/`, `models_*/`, `data/`, `frontend/_threeui_backup/`, the old screening-room pages, `frontend/revio.html` (Vercel serves `index.html` at that address), container files, `.gitattributes`, `.vscode/`, `pyrightconfig.json`. `~` `api/index.py` (health response no longer lists the removed models), `README.md`, tests, workflow, ignore files.
- **Results:** 70 API and site tests (Python 3.12) and 22 frontend tests pass (command output).
- **Next:** §2.

### S-2026-12-24 — Full audit and repair
- **Intent:** find everything wrong with the project, fix it, and repeat until a pass is clean.
- **Changes:** `~` `api/index.py`, `api/requirements.txt`, model metadata, `frontend/index.html`, `revio.html`, `js/revio-app.js`, CSS, `backend/`, `ml_service/`, container files, `vercel.json`, `README.md`; `+` `frontend/js/revio-core.js`, `frontend/js/demo-reviews.js`, `evaluation/`, `scripts/`, `tests/`, `.github/workflows/tests.yml`, `backend/test/`, `.dockerignore`; `-` `backend/.env`. The previous chronicle moved unchanged to the archive.
- **Results:** see §6. Second pass: 71 API/site tests, 23 frontend tests and 9 gateway tests pass; an offline `vercel build` succeeds; the gateway container was built, started and answered (all command output, 2026-12-24).
- **Problems & causes:** production outage traced to the Vercel link (§0).
- **Second pass (independent review):** 12 more defects fixed. New imports are added to existing reviews; sample data stays marked as fictional and never mixes with real reviews; rows over 20,000 characters and unclosed quotes are reported; Back is no longer trapped; the unused Industry setting is gone; topic bars open the reviews they count; more date formats and domain labels are recognised; the ML health check returns 503 when no model loads; keyboard focus in the menu and dialog.
- **Third pass (same reviewer):** all 12 confirmed fixed; 3 more fixed. A finished CSV can no longer be imported twice; the ML health check also accepts a working Revio model, so Compose starts without Git LFS files; the gateway can allow one framing site (`FRAME_ANCESTOR`), needed for Hugging Face Spaces. `.gitattributes` keeps container scripts on Unix line endings. After these fixes 71 + 23 + 9 tests and the ML smoke test pass; a fourth review pass was not run.
- **Also changed:** `Dockerfile` and `supervisord.conf` run as user 1000 without nginx (`nginx.conf` removed; the gateway serves port 7860); gateway limit is 300 requests per 15 minutes.
- **Decisions:** the tests, docs and scripts deleted on 2026-11-01 were not restored; new, smaller ones were written. The older comparison was repaired and not deleted.
- **Next:** §2.

### Earlier sessions
- 2026-10-29 to 2026-11-01: `git show 76a1c1b:PROJECT_CHRONICLE.md`

## 14. Glossary
| Term | Meaning |
| :--- | :--- |
| Candidate / champion | The model in use / the earlier model kept for rollback |
| Corridor | Probabilities from 0.40 to 0.60, always read by a person |
| Negative recall | Share of truly negative reviews labelled negative |
