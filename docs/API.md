# PrepPilot AI — API Reference

Base URL: `http://localhost:5000/api`

All responses use a consistent envelope:

```json
{ "success": true, "message": "Success", "data": { } }
```

Errors:

```json
{ "success": false, "message": "Validation failed", "errors": { "email": ["Invalid email address"] } }
```

Authenticated routes require a header: `Authorization: Bearer <accessToken>`.

---

## Health

### `GET /health`
Returns service status and the active AI provider (`gemini` or `mock`).

---

## Auth

### `POST /auth/signup`
```json
{ "name": "Jane Doe", "email": "jane@example.com", "password": "secret123" }
```
→ `201` `{ user, tokens: { accessToken } }`

### `POST /auth/login`
```json
{ "email": "jane@example.com", "password": "secret123" }
```
→ `200` `{ user, tokens: { accessToken } }`

### `GET /auth/me`  🔒
Returns the authenticated user.

### `PATCH /auth/me`  🔒
```json
{ "name": "Jane", "targetRole": "Backend Engineer", "targetCompanies": ["Google"] }
```

### `POST /auth/logout`  🔒
Stateless logout (client discards token).

---

## Resume (Module 1)  🔒

### `POST /resume/analyze`
`multipart/form-data` with field `resume` (PDF).
→ ATS score, strength score, parsed entities, suggestions, ML prediction.

### `GET /resume`
List recent analyses.

### `GET /resume/:id`
Get a single analysis.

### `DELETE /resume/:id`
Delete an analysis.

---

## Companies (Module 2)  🔒

### `GET /companies`
List supported companies.

### `POST /companies/plan`
```json
{ "company": "Google" }
```
→ Interview process, DSA topics, CS subjects, questions, tips, resources.

---

## Interviews (Module 3)  🔒

### `POST /interviews`
```json
{ "company": "Amazon", "role": "Software Engineer", "difficulty": "Medium" }
```
→ New session with generated questions.

### `POST /interviews/:id/submit`
```json
{ "answers": [{ "questionIndex": 0, "answer": "..." }] }
```
→ Evaluation with overall/technical/communication/confidence scores.

### `GET /interviews` · `GET /interviews/:id`
List / fetch sessions.

---

## DSA (Module 4)  🔒

### `POST /dsa`
```json
{ "title": "Two Sum", "topic": "Arrays", "difficulty": "Easy", "url": "https://..." }
```

### `GET /dsa`
List solved problems.

### `GET /dsa/stats`
Totals by difficulty, topic breakdown, streak and weekly counts.

### `DELETE /dsa/:id`
Remove a problem.

---

## Chat — Career Mentor (Module 5)  🔒

### `POST /chat`
```json
{ "conversationId": "optional", "message": "Build me a DSA roadmap" }
```
→ Full conversation including the assistant reply.

### `GET /chat` · `GET /chat/:id` · `DELETE /chat/:id`
List / fetch / delete conversations.

---

## RAG — Study Assistant (Module 6)  🔒

### `POST /rag/ingest`
`multipart/form-data` with field `document` (PDF / text).
→ Chunked & embedded document.

### `POST /rag/query`
```json
{ "question": "What is dynamic programming?" }
```
→ `{ answer, sources: [{ document, paragraph, score }] }`

### `GET /rag` · `DELETE /rag/:id`
List / delete documents.

---

## Analytics (Module 7)  🔒

### `GET /analytics/dashboard`
Aggregated dashboard data (scores, DSA, interviews, target companies, recent activity).

### `GET /analytics/overview`
Time-series for resume scores, interview scores, DSA progress and learning progress.

---

## ML Resume Score Predictor (Module 8)

Served by the Python FastAPI service (`http://localhost:8000`). The backend proxies to it
via `MlService` and falls back to a local heuristic when offline.

### `POST /predict`
```json
{ "numSkills": 12, "numProjects": 4, "experienceYears": 2, "numCertifications": 1, "resumeLength": 1800 }
```
→ `{ "score": 82, "label": "Strong", "confidence": 0.91, "model": "RandomForest" }`
