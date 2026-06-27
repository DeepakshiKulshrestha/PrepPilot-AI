"""
PrepPilot AI — Resume Score Predictor (FastAPI service).

Exposes:
  GET  /health   -> service status
  POST /predict  -> resume score prediction

The model is loaded from models/resume_model.joblib. If it is missing, the
service trains it on first startup so the endpoint always works.

Run:  uvicorn app:app --reload --port 8000
"""

from __future__ import annotations

import os

import joblib
import numpy as np
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

import train as trainer

app = FastAPI(title="PrepPilot AI — ML Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

_bundle = None


def get_bundle():
    global _bundle
    if _bundle is None:
        if not os.path.exists(trainer.MODEL_PATH):
            trainer.train()
        _bundle = joblib.load(trainer.MODEL_PATH)
    return _bundle


class Features(BaseModel):
    numSkills: int = Field(ge=0)
    numProjects: int = Field(ge=0)
    experienceYears: float = Field(ge=0)
    numCertifications: int = Field(ge=0)
    resumeLength: int = Field(ge=0)


class Prediction(BaseModel):
    score: int
    label: str
    confidence: float
    model: str


@app.get("/health")
def health() -> dict:
    return {"status": "ok", "service": "preppilot-ml"}


@app.post("/predict", response_model=Prediction)
def predict(features: Features) -> Prediction:
    bundle = get_bundle()
    model = bundle["model"]
    feature_order = bundle["features"]

    row = np.array([[getattr(features, f) for f in feature_order]], dtype=float)

    label = str(model.predict(row)[0])

    confidence = 0.7
    if hasattr(model, "predict_proba"):
        proba = model.predict_proba(row)[0]
        confidence = float(np.max(proba))

    # Map label + confidence to a 0-100 score for the dashboard.
    base = {"Low": 30, "Average": 60, "Strong": 85}.get(label, 50)
    score = int(min(100, max(0, base + (confidence - 0.7) * 40)))

    return Prediction(
        score=score,
        label=label,
        confidence=round(confidence, 3),
        model=bundle["name"],
    )
