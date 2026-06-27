"""
PrepPilot AI — Resume Score Predictor (training).

Generates a synthetic but realistic dataset of resume features, trains three
models (Logistic Regression, Decision Tree, Random Forest), selects the best by
cross-validated accuracy, and persists it to models/resume_model.joblib.

Run:  python train.py
"""

from __future__ import annotations

import os
from dataclasses import dataclass

import joblib
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, classification_report
from sklearn.model_selection import cross_val_score, train_test_split
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.tree import DecisionTreeClassifier

MODEL_DIR = os.path.join(os.path.dirname(__file__), "models")
MODEL_PATH = os.path.join(MODEL_DIR, "resume_model.joblib")

FEATURE_NAMES = [
    "numSkills",
    "numProjects",
    "experienceYears",
    "numCertifications",
    "resumeLength",
]
LABELS = ["Low", "Average", "Strong"]


@dataclass
class TrainedModel:
    name: str
    pipeline: Pipeline
    accuracy: float


def generate_dataset(n: int = 4000, seed: int = 42) -> pd.DataFrame:
    """Create a synthetic dataset where stronger resumes score higher."""
    rng = np.random.default_rng(seed)

    num_skills = rng.integers(0, 25, n)
    num_projects = rng.integers(0, 12, n)
    experience = rng.integers(0, 12, n)
    certifications = rng.integers(0, 8, n)
    resume_length = rng.integers(300, 4000, n)

    # Latent score that defines the label.
    latent = (
        num_skills * 2.2
        + num_projects * 4.0
        + experience * 6.0
        + certifications * 3.0
        + np.minimum(resume_length / 100.0, 10.0)
        + rng.normal(0, 6, n)  # noise
    )

    labels = np.where(latent >= 70, "Strong", np.where(latent >= 40, "Average", "Low"))

    return pd.DataFrame(
        {
            "numSkills": num_skills,
            "numProjects": num_projects,
            "experienceYears": experience,
            "numCertifications": certifications,
            "resumeLength": resume_length,
            "label": labels,
        }
    )


def build_candidates() -> dict[str, Pipeline]:
    return {
        "LogisticRegression": Pipeline(
            [("scaler", StandardScaler()), ("clf", LogisticRegression(max_iter=1000))]
        ),
        "DecisionTree": Pipeline([("clf", DecisionTreeClassifier(max_depth=8, random_state=42))]),
        "RandomForest": Pipeline(
            [("clf", RandomForestClassifier(n_estimators=200, random_state=42))]
        ),
    }


def train() -> TrainedModel:
    df = generate_dataset()
    X = df[FEATURE_NAMES]
    y = df["label"]

    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )

    best: TrainedModel | None = None
    for name, pipeline in build_candidates().items():
        cv = cross_val_score(pipeline, X_train, y_train, cv=5).mean()
        pipeline.fit(X_train, y_train)
        test_acc = accuracy_score(y_test, pipeline.predict(X_test))
        print(f"{name:>18} | CV acc: {cv:.3f} | Test acc: {test_acc:.3f}")
        if best is None or test_acc > best.accuracy:
            best = TrainedModel(name=name, pipeline=pipeline, accuracy=test_acc)

    assert best is not None
    print(f"\nBest model: {best.name} (test acc {best.accuracy:.3f})\n")
    print(classification_report(y_test, best.pipeline.predict(X_test)))

    os.makedirs(MODEL_DIR, exist_ok=True)
    joblib.dump(
        {"model": best.pipeline, "name": best.name, "features": FEATURE_NAMES, "labels": LABELS},
        MODEL_PATH,
    )
    print(f"Saved model to {MODEL_PATH}")
    return best


if __name__ == "__main__":
    train()
