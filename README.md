<div align="center">

<a href="https://revio-taupe.vercel.app"><img src="docs/images/hero.webp" width="100%" alt="A crowd of grey, sleeping characters wakes up as red, yellow and green faces under the word revio."></a>

# Every word has weight.

**Revio reads your customer reviews, weighs their words, and tells you which ones a person should read.**

[![Open the app](https://img.shields.io/badge/Open_the_app-3d5afe?style=for-the-badge)](https://revio-taupe.vercel.app)
[![Tests](https://img.shields.io/github/actions/workflow/status/gautamhardik/Revio/tests.yml?branch=main&style=for-the-badge&label=tests&color=22cf74&labelColor=17102f)](https://github.com/gautamhardik/Revio/actions/workflows/tests.yml)
[![MIT license](https://img.shields.io/badge/license-MIT-ffc21f?style=for-the-badge&labelColor=17102f)](LICENSE)

[The app](#take-a-walk-through-it) · [How it decides](#how-it-decides) · [How good is it?](#how-good-is-it) · [Run it](#run-it-yourself) · [API](#api)

</div>

<br>

## It is not a dashboard. It is a scale.

Revio's model gives every word a weight and adds the weights up. So the app shows exactly that: the words of a review drop onto a balance as blocks, and each block carries the number the model really used.

<img src="docs/images/weigh.webp" width="100%" alt="Words from a pizza review fall onto a balance. It settles at 45 percent positive, so a person should read it.">

> *“The pizza arrived steaming hot and crispy, but the delivery driver took fifty minutes…”*
> **45% positive.** The model is not sure, so it does not guess. It asks a person.

<br>

## Take a walk through it

Every review is a small character, and the same characters follow you from place to place. Red with horns is negative, yellow and square is mixed, green and round is positive.

<table>
<tr>
<td width="50%"><img src="docs/images/pour.webp" alt="Grey characters pour through a funnel into a jar and turn red, yellow or green."><h3>Pour</h3>Drop in a spreadsheet of up to 2,500 reviews. Revio finds the review column by itself. The reviews go in asleep and wake up as they are scored.</td>
<td width="50%"><img src="docs/images/sort.webp" alt="Reviews stand on trays; cards with single reviews fly past one by one."><h3>Sort</h3>See who needs a person. Search, filter, export, or go through the urgent ones card by card.</td>
</tr>
<tr>
<td width="50%"><img src="docs/images/stack.webp" alt="Characters pile up into columns by topic, week and mood."><h3>Stack</h3>Compare topics, weeks and moods. The columns are not a chart about your reviews. They are your reviews.</td>
<td width="50%"><img src="docs/images/proof.webp" alt="Three thousand characters on trays; 64 red ones stand in the middle of the green tray."><h3>Proof</h3>Meet all 3,000 test reviews, one character each, including the 64 complaints that slipped through.</td>
</tr>
</table>

<img src="docs/images/phones.webp" width="100%" alt="Three phones showing the Weigh, Sort and Stack places.">

It also has a night mode and optional sound, works from the keyboard, and still works without 3D or with less movement. The reviews in these pictures are made up.

<br>

## How it decides

<img src="docs/images/routing.webp" width="100%" alt="Below 40 percent positive a person reads the review. From 40 to 60 percent the model is not sure, so a person reads it. Above 60 percent it can wait, unless the topic is not covered.">

```mermaid
flowchart LR
    A([Review]) --> B[Known words<br/>and letter patterns]
    B --> C[Add up<br/>their weights]
    C --> D{How positive?}
    D -->|below 40%| P([A person reads it])
    D -->|40 to 60%| P
    D -->|above 60%| E{Topic covered?}
    E -->|no| P
    E -->|yes| L([It can wait])
```

- **The model** is a logistic regression over 65,000 word and letter patterns, trained on 9,600 Yelp reviews. It is a 1.2 MB file and needs no GPU.
- **The explanation is the calculation.** The blocks on the balance add up to the score. Nothing is estimated afterwards.
- **Topics it does not cover**, such as telecom, parcels, cryptocurrency or car repair, always go to a person, however happy the review sounds.
- **If the server cannot answer, you get no score.** The app never makes one up.

<br>

## How good is it?

Both models were tested on the same 3,000 Yelp reviews they had never seen, half of them negative.

| Model | Complaints found | Right when it says “negative” | Praise found | Accuracy | Macro F1 | Complaints marked “can wait” |
|:--|:-:|:-:|:-:|:-:|:-:|:-:|
| **In use** (`candidate`) | **94.87%** | 90.93% | 90.53% | **92.70%** | 92.70% | 4.27% |
| Earlier (`champion`) | 92.33% | 92.58% | 92.60% | 92.47% | 92.47% | **3.87%** |

The last column matters most: nobody would be asked to read those reviews. The figures come from [`evaluation/results.json`](evaluation/results.json), and `python evaluation/evaluate.py` recreates them from the public dataset.

**What it cannot do**

- Sarcasm can fool it, because it only sees short phrases.
- It has not learned from three-star reviews, so lukewarm opinions are unfamiliar.
- It is made for English reviews of local businesses, and tested on nothing else.
- Real reviews are rarely half negative, so your shares will differ.
- The public API has no login or rate limit. Add one before you rely on it.

<br>

## Run it yourself

You need Python 3.12 or 3.13.

```bash
git clone https://github.com/gautamhardik/Revio.git
cd Revio
pip install -r requirements.txt
python -m uvicorn index:app --app-dir api --port 8000
```

In a second terminal:

```bash
python -m http.server 3000 --directory frontend
```

Then open http://localhost:3000.

<details>
<summary><b>Change the site and run the tests</b></summary>

<br>

The site needs Node.js 22 or later to build. `frontend/app.js` and `frontend/app.css` are built from `frontend/src` and committed, because Vercel serves them as they are.

```bash
npm ci
npm run build     # or: npm run watch
npm test          # CSV reading, filters, layouts, page checks
pytest            # API, model files, published figures
```

</details>

## API

```bash
curl -X POST https://revio-taupe.vercel.app/api/v1/revio/predict \
  -H "Content-Type: application/json" \
  -d '{"text": "Lovely room, but we waited an hour to check in."}'
```

| Endpoint | What it does |
|:--|:--|
| `POST /api/v1/revio/predict` | Scores one review: `{"text": "...", "domain": "hotel"}` (`domain` is optional) |
| `POST /api/v1/revio/batch` | Scores up to 100: `{"reviews": [...], "domains": [...]}`, with one result per review, in order |
| `GET /api/v1/revio/models` | Lists the models and their thresholds |
| `GET /api/v1/health` | Answers 200 if the model loads, and 503 if not |

<details>
<summary><b>Server settings</b></summary>

<br>

| Variable | Default | Meaning |
|:--|:--|:--|
| `REVIO_ACTIVE_MODEL` | `candidate` | `candidate` or `champion` |
| `REVIO_ALLOWED_ORIGINS` | the two local addresses on port 3000 | Other websites that may call the API, separated by commas |

A model file that is missing, damaged or different from its recorded SHA-256 is refused with a 503. The API never switches models by itself.

</details>

## What is in here

```
api/          The FastAPI app and the two model files
frontend/     The site: src/ is the source, app.js and app.css are built
evaluation/   The test script and its results
scripts/      Builds the example reviews from the real model
tests/        API, site and frontend tests
docs/         Project chronicle and pictures
```

## Thanks to

[three.js](https://threejs.org) for drawing the 3D world (the characters, the balance, the physics and the sounds are written for this project), [Bagel Fat One](https://github.com/JAMO-TYPEFACE/BagelFat) and [Onest](https://github.com/googlefonts/onest) for the letters (SIL Open Font License), and the makers of the [Yelp Review Polarity](https://huggingface.co/datasets/fancyzhx/yelp_polarity) dataset.

Released under the [MIT license](LICENSE).
