# PrepPilot AI

> **AI-Powered Placement Preparation Platform**

PrepPilot AI helps students prepare for internships and placements using Artificial
Intelligence, Machine Learning, and Generative AI. Upload resumes for ATS analysis,
build company-specific preparation plans, practice AI mock interviews, track DSA
progress, chat with an AI career mentor, and ask questions from your own study notes
using Retrieval-Augmented Generation (RAG).

The UI is a modern SaaS experience inspired by Linear, Notion, Stripe Dashboard, and Vercel.

---

## ✨ Features

| Module | Description |
| ------ | ----------- |
| **AI Resume Analyzer** | Upload a PDF resume, extract structured data, get an ATS score, strengths, missing keywords and improvement suggestions. |
| **Company Preparation** | Company-specific interview process, DSA topics, CS subjects, HR/technical/project questions, tips and resources. |
| **AI Mock Interview** | AI-generated questions by company/role/difficulty, with scored feedback (technical, communication, confidence). |
| **DSA Tracker** | Track solved problems by difficulty & topic, daily streaks and weekly progress with charts. |
| **AI Career Mentor** | Conversational AI mentor for career advice, roadmaps and project suggestions with chat history. |
| **RAG Study Assistant** | Upload notes/PPTs/interview experiences and ask grounded questions with source citations. |
| **Analytics** | Resume score history, interview scores, DSA & learning progress dashboards. |
| **ML Resume Score Predictor** | Python scikit-learn model exposed via REST and surfaced on the dashboard. |

---

## 🏗️ Architecture

```
preppilot-ai/
├── frontend/    # Next.js (App Router) + TypeScript + Tailwind + shadcn/ui
├── backend/     # Node.js + Express + TypeScript + MongoDB (Mongoose)
├── ml/          # Python + scikit-learn + FastAPI (resume score predictor)
├── shared/      # Shared TypeScript types & constants
└── docs/        # Architecture & API documentation
```

```
┌────────────┐      REST/JSON      ┌────────────┐      Mongoose      ┌──────────┐
│  Frontend  │ ─────────────────▶ │   Backend   │ ─────────────────▶│ MongoDB  │
│  Next.js   │ ◀───────────────── │   Express   │ ◀──────────────── │          │
└────────────┘                     └─────┬───────┘                   └──────────┘
                                         │
                         ┌───────────────┼────────────────┐
                         ▼               ▼                 ▼
                   ┌──────────┐   ┌─────────────┐   ┌────────────┐
                   │ Gemini   │   │ ML Service  │   │  Vector DB │
                   │ (GenAI)  │   │ (FastAPI)   │   │ (Chroma)   │
                   └──────────┘   └─────────────┘   └────────────┘
```

---

## 🚀 Tech Stack

**Frontend:** Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, React Query, React Hook Form, Zod, Recharts

**Backend:** Node.js, Express, TypeScript, Mongoose

**Database:** MongoDB

**Auth:** JWT, bcrypt

**AI:** Google Gemini API (OpenAI-compatible service abstraction)

**ML:** Python, scikit-learn, FastAPI

**RAG:** ChromaDB / FAISS (+ optional LangChain)

---

## 🧑‍💻 Local Development

### Prerequisites
- Node.js >= 18
- Python >= 3.10
- MongoDB (local or Atlas)

### 1. Clone & install

```bash
git clone <repo-url> preppilot-ai
cd preppilot-ai

# Backend
cd backend && npm install

# Frontend
cd ../frontend && npm install

# ML (optional)
cd ../ml && pip install -r requirements.txt
```

### 2. Configure environment

Copy each `.env.example` to `.env` (or `.env.local` for the frontend) and fill in values.

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env.local
```

> **AI keys are optional.** Without a `GEMINI_API_KEY` the backend automatically falls
> back to deterministic mock responses, so every feature remains fully functional for
> demos. Adding a real key later requires **no code changes**.

### 3. Run

```bash
# Terminal 1 — backend (http://localhost:5000)
cd backend && npm run dev

# Terminal 2 — frontend (http://localhost:3000)
cd frontend && npm run dev

# Terminal 3 — ML service (http://localhost:8000) [optional]
cd ml && uvicorn app:app --reload
```

---

## 📦 Deployment

- **Frontend** → Vercel (set `NEXT_PUBLIC_API_URL` to your backend URL)
- **Backend** → Railway / Render (set Mongo + JWT + AI env vars)
- **ML** → Railway / Render (Dockerfile / `uvicorn`)

---

## 📚 Documentation

- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — system design & data flow
- [`docs/API.md`](docs/API.md) — full REST API reference

---

## 📝 License

MIT © PrepPilot AI
