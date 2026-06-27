# PrepPilot AI — Architecture

## Overview

PrepPilot AI is a monorepo composed of four cooperating services:

| Service | Tech | Responsibility |
| ------- | ---- | -------------- |
| `frontend` | Next.js (App Router) | SaaS UI, auth flows, dashboards, module pages |
| `backend` | Express + TypeScript | REST API, auth, business logic, persistence, AI orchestration |
| `ml` | Python + FastAPI + scikit-learn | Resume score prediction model |
| `shared` | TypeScript | Cross-cutting types & constants |

## High-level data flow

```
User ──▶ Next.js (React Query) ──▶ Express REST API ──▶ MongoDB
                                        │
                      ┌─────────────────┼──────────────────┐
                      ▼                 ▼                  ▼
               Gemini GenAI      ML FastAPI service   Chroma vector DB
            (resume/interview/    (score predictor)   (RAG embeddings)
             mentor/company)
```

## Backend layering (clean architecture)

```
routes/        HTTP routing only
  └─ controllers/   request/response orchestration, validation
       └─ services/     business logic, AI orchestration, DB access
            └─ models/       Mongoose schemas
middlewares/   auth, error handling, rate limiting, uploads
utils/         logger, async handler, token helpers, ApiError
config/        env loading, database connection
```

### AI abstraction

`services/ai/` exposes a single `aiClient` interface (`generate`, `generateJson`).
Two providers implement it:

- **GeminiProvider** — real Google Gemini API calls (used when `GEMINI_API_KEY` is set).
- **MockProvider** — deterministic offline responses (used when no key is present).

This means every AI feature is fully wired end-to-end. Adding a key flips the provider
with **zero code changes** in controllers/services.

## RAG pipeline

1. Upload document → text extraction (`pdf-parse`) → chunking.
2. Each chunk embedded (Gemini embeddings or mock hash embedding) → stored in Chroma.
3. Query → embed → similarity search → top-k chunks → grounded answer with citations.

The `RagService` abstracts the vector store so Chroma/FAISS are interchangeable.

## ML service

`ml/` trains Logistic Regression, Decision Tree and Random Forest on synthetic resume
features, selects the best model by accuracy, and serves predictions via FastAPI at
`POST /predict`. The backend proxies to it through `MlService` with a graceful local
fallback when the service is unavailable.

## Authentication

- Stateless JWT access tokens (`Authorization: Bearer <token>`).
- Passwords hashed with bcrypt.
- `protect` middleware guards all `/api/*` routes except `/auth/*` and health.
- Frontend stores the token and rehydrates the session via `/auth/me`.
