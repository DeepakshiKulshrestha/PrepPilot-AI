# PrepPilot AI — ML Service

Resume Score Predictor built with scikit-learn and served via FastAPI.

## Models
Trains and compares **Logistic Regression**, **Decision Tree**, and **Random Forest**,
then persists the best performer by test accuracy.

## Features
`numSkills`, `numProjects`, `experienceYears`, `numCertifications`, `resumeLength`.

## Setup

```bash
pip install -r requirements.txt

# (optional) train explicitly — the service also auto-trains on first run
python train.py

# serve
uvicorn app:app --reload --port 8000
```

## API

`POST /predict`

```json
{
  "numSkills": 12,
  "numProjects": 4,
  "experienceYears": 2,
  "numCertifications": 1,
  "resumeLength": 1800
}
```

Response:

```json
{ "score": 82, "label": "Strong", "confidence": 0.91, "model": "RandomForest" }
```

> The backend calls this service automatically and falls back to a local heuristic
> if the service is offline, so the dashboard always shows a prediction.
