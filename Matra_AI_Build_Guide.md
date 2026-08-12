# Matra AI — Build Guide, Architecture & Folder Structure

> Voice-first, multilingual maternal health assistant for rural India (Team Aikya). Step-by-step build order, production-grade repo structuring, and the feature checklist.

---

## 1. Repo Strategy

Use a **polyrepo (3 repos)**, not a monorepo, so frontend/backend/AI-service can be deployed, scaled, and versioned independently.

| Repo | Stack | Deploys to |
|---|---|---|
| `matra-frontend` | React 19 + TypeScript + Vite (PWA) | Vercel |
| `matra-backend` | Node.js + Express + MongoDB | Render / Railway |
| `matra-ai-service` | Python + FastAPI (speech, vision, LLM orchestration) | Render / GPU host (Modal, Fly.io, RunPod) |

**Boundary rule:** the frontend never talks to `matra-ai-service` directly — always through `matra-backend`. Keeps auth, rate-limiting, and audit logging centralized, and lets you swap AI models without touching the client.

---

## 2. Step-Wise Build Order

Build in this order — each step starts only once the previous step's exit criteria is met.

### Step 1 — Foundation (Week 1)
- [ ] Set up 3 repos with the folder structures in Section 4
- [ ] Backend: Express server + MongoDB connection + health-check endpoint
- [ ] Backend: User schema + JWT auth (signup/login) for **women** and **ASHA workers** as two roles
- [ ] Frontend: Vite + React + TS scaffold, routing, Tailwind, base layout
- [ ] Frontend: language-select screen (hardcode 2–3 languages first)
- [ ] `.env.example` in all 3 repos — never commit real secrets
- **Exit criteria:** user can sign up, log in, land on a blank dashboard; backend/frontend talk locally

### Step 2 — Onboarding & Profile Flow (Week 2)
- [ ] Backend: Profile schema (age, diet type, gestational week, language, ASHA assignment)
- [ ] Backend: `POST /users/profile`, `GET /users/me`
- [ ] Frontend: onboarding flow (language → age/diet → review); text first, voice layered in Step 3
- [ ] Frontend: local state persistence so onboarding survives a refresh/offline moment
- **Exit criteria:** full onboarding flow works end-to-end, profile retrievable

### Step 3 — AI Service Skeleton + Speech (Week 3)
- [ ] AI service: FastAPI scaffold, health-check, versioned API (`/v1/...`)
- [ ] AI service: ASR/TTS integration (start with **Bhashini** — Govt of India multilingual speech API — or Whisper as fallback)
- [ ] Backend: proxy routes to AI service (`POST /ai/transcribe`, `POST /ai/speak`) — frontend never calls AI service directly
- [ ] Frontend: voice recording UI, TTS playback
- **Exit criteria:** user speaks a sentence in a regional language, gets it transcribed + read back

### Step 4 — Symptom Capture + Risk Triage (Week 4)
- [ ] Backend: `SymptomSubmission` schema + endpoint
- [ ] AI service: LLM-based risk classifier (rule-augmented, not pure free-text) → `{urgency, reasoning, flagged_symptoms}`
- [ ] Backend: store risk result, trigger notification if `urgency = high`
- [ ] Frontend: symptom input (voice/text) + urgent-action banner
- **Exit criteria:** a danger-sign symptom (e.g. "heavy bleeding") correctly triggers a high-urgency flag end-to-end

### Step 5 — Visual Diagnostics (Week 5–6)
- [ ] AI service: eyelid pallor classifier (transfer-learned CNN on curated anaemia dataset)
- [ ] AI service: nail discoloration classifier
- [ ] AI service: confidence scoring on every prediction — reject/flag below threshold
- [ ] Backend: `Scan` schema (photo type, storage ref, AI findings, confidence, reviewed_by)
- [ ] Backend + Frontend: image upload with client-side compression, guided capture UI (lighting/angle tips)
- [ ] Object storage integration (S3-compatible — Cloudflare R2 or AWS S3)
- **Exit criteria:** photo upload returns a confidence-scored screening result, stored and retrievable

### Step 6 — Ultrasound Analysis + Full AI Report (Week 7–8)
- [ ] AI service: ultrasound image/PDF parsing → foetal growth metric extraction
- [ ] AI service: LLM report generator — profile + symptoms + scans → structured output (patient profile, clinical update, nutrient matrix, 7-day meal plan, dietary rules, urgent action)
- [ ] AI service: always enforce structured JSON output (never free text)
- [ ] Backend: `AIReport` schema + fetch-latest-report endpoint
- [ ] Frontend: report screen — profile card, clinical update, meal plan tabs, nutrient matrix table, urgent-action banner
- **Exit criteria:** full pipeline (voice/photo/scan in → complete AI report out) works for one full test case

### Step 7 — Human-in-the-Loop Review + Safety Layer (Week 9–10)
- [ ] Backend: `ReviewQueue` schema — low-confidence/high-risk cases route here before/alongside delivery
- [ ] Minimal internal review UI for a clinical advisor to approve/edit flagged AI outputs
- [ ] Backend: audit log on every access to a health record
- **Exit criteria:** a low-confidence case is provably held for review, never silently shown as final

### Step 8 — ASHA Worker Dashboard (Week 11–12)
- [ ] Backend: `GET /asha/cases` — assigned women, sortable by risk/gestational week
- [ ] Backend: notification service (push/SMS) for high-risk flags
- [ ] Frontend: separate dashboard route/layout for ASHA role (case list, filters, visit-log form)
- **Exit criteria:** ASHA worker logs in, sees real case list, gets notified on new high-risk case

### Step 9 — Offline-First + Sync (Week 13)
- [ ] Frontend: local queue (IndexedDB) for offline submissions
- [ ] Frontend: background sync worker with idempotent submission IDs
- [ ] Backend: idempotency key handling to prevent duplicate AI processing
- **Exit criteria:** airplane-mode test — capture offline, reconnect, syncs exactly once

### Step 10 — Schemes, Reminders, SOS (Week 14–15)
- [ ] Backend: configurable scheme rules table + matching endpoint
- [ ] Backend: reminder scheduler (supplements, checkups, meal plan nudges)
- [ ] Frontend + Backend: SOS button → nearest ASHA worker / emergency contact
- **Exit criteria:** eligible schemes show correctly for a test profile; SOS reaches a real notification

### Step 11 — Hardening & Pilot Readiness (Week 16)
- [ ] Security pass: rate limiting, input validation everywhere, encryption at rest, RBAC audit
- [ ] Consent flow (voice-recorded, plain language) at onboarding
- [ ] Load test AI service endpoints; add request queueing/backpressure
- [ ] Error monitoring + logging (Sentry or similar) across all 3 services
- **Exit criteria:** go/no-go checklist for pilot complete (see System Design doc §7–8)

---

## 3. Production-Grade Feature Checklist

| Category | Must have |
|---|---|
| Auth & access | JWT + refresh tokens, role-based access (woman / ASHA / admin), rate-limited login |
| Validation | Schema validation on every request (Zod/Joi backend, matching frontend validation) |
| Error handling | Centralized error middleware, typed error responses, no raw stack traces to client |
| Logging & monitoring | Structured logs (pino/winston), request tracing IDs, uptime + error monitoring |
| Testing | Unit tests, integration tests, at least one E2E happy-path test |
| CI/CD | GitHub Actions: lint + test + build on every PR; auto-deploy on merge |
| Config management | Environment-based config, secrets never in repo, `.env.example` kept current |
| API versioning | `/v1/` prefix on all AI service + backend routes from day one |
| Data privacy | Encryption at rest + in transit, signed time-limited URLs, audit logging |
| Offline resilience | Local queue, idempotent sync, cached last report |
| AI safety | Confidence scoring, human review queue, structured (never free-text) AI output |
| Accessibility | Voice-first flows, large tap targets, minimal text, works on low-end Android |

---

## 4. Folder Structures

### 4.1 Backend — `matra-backend/` (Node.js + Express + MongoDB)

```
matra-backend/
├── src/
│   ├── config/
│   │   ├── env.ts                 # validated env var loading
│   │   ├── db.ts                  # MongoDB connection
│   │   └── constants.ts
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.routes.ts
│   │   │   ├── auth.validation.ts
│   │   │   └── auth.test.ts
│   │   ├── users/
│   │   │   ├── user.model.ts
│   │   │   ├── user.controller.ts
│   │   │   ├── user.service.ts
│   │   │   ├── user.routes.ts
│   │   │   └── user.test.ts
│   │   ├── symptoms/
│   │   │   ├── symptom.model.ts
│   │   │   ├── symptom.controller.ts
│   │   │   ├── symptom.service.ts
│   │   │   └── symptom.routes.ts
│   │   ├── scans/
│   │   │   ├── scan.model.ts
│   │   │   ├── scan.controller.ts
│   │   │   ├── scan.service.ts
│   │   │   ├── scan.routes.ts
│   │   │   └── storage.service.ts # S3/R2 signed URL logic
│   │   ├── reports/
│   │   │   ├── report.model.ts
│   │   │   ├── report.controller.ts
│   │   │   ├── report.service.ts
│   │   │   └── report.routes.ts
│   │   ├── schemes/
│   │   │   ├── scheme.model.ts    # configurable eligibility rules
│   │   │   ├── scheme.service.ts
│   │   │   └── scheme.routes.ts
│   │   ├── asha/
│   │   │   ├── asha.controller.ts # case list, assignment, dashboard queries
│   │   │   ├── asha.service.ts
│   │   │   └── asha.routes.ts
│   │   ├── review-queue/
│   │   │   ├── review.model.ts
│   │   │   ├── review.service.ts
│   │   │   └── review.routes.ts
│   │   └── notifications/
│   │       ├── notification.service.ts
│   │       ├── sms.provider.ts
│   │       ├── push.provider.ts
│   │       └── notification.routes.ts
│   ├── middleware/
│   │   ├── auth.middleware.ts     # JWT verification, role guard
│   │   ├── error.middleware.ts    # centralized error handler
│   │   ├── rateLimit.middleware.ts
│   │   ├── validate.middleware.ts # schema validation wrapper
│   │   └── requestLogger.middleware.ts
│   ├── integrations/
│   │   └── aiService.client.ts    # typed client for calling matra-ai-service
│   ├── utils/
│   │   ├── logger.ts
│   │   ├── apiResponse.ts         # consistent response shape
│   │   └── idempotency.ts
│   ├── app.ts                     # express app assembly
│   └── server.ts                  # entrypoint
├── tests/
│   └── integration/
├── .env.example
├── .eslintrc.js
├── tsconfig.json
├── package.json
└── Dockerfile
```

### 4.2 Frontend — `matra-frontend/` (React 19 + TS + Vite)

```
matra-frontend/
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   ├── router.tsx              # role-based routes (woman vs ASHA)
│   │   └── providers.tsx           # query client, auth context, i18n
│   ├── features/
│   │   ├── onboarding/
│   │   │   ├── components/
│   │   │   ├── hooks/
│   │   │   ├── api.ts
│   │   │   └── OnboardingFlow.tsx
│   │   ├── symptoms/
│   │   │   ├── components/
│   │   │   ├── VoiceRecorder.tsx
│   │   │   ├── api.ts
│   │   │   └── SymptomCapture.tsx
│   │   ├── scans/
│   │   │   ├── components/
│   │   │   ├── UploadGuide.tsx     # lighting/angle capture tips
│   │   │   ├── api.ts
│   │   │   └── ScanUpload.tsx
│   │   ├── report/
│   │   │   ├── components/
│   │   │   │   ├── PatientProfileCard.tsx
│   │   │   │   ├── ClinicalUpdate.tsx
│   │   │   │   ├── NutrientMatrix.tsx
│   │   │   │   ├── MealPlanTabs.tsx
│   │   │   │   └── UrgentActionBanner.tsx
│   │   │   ├── api.ts
│   │   │   └── ReportView.tsx
│   │   ├── schemes/
│   │   ├── sos/
│   │   └── asha-dashboard/
│   │       ├── components/
│   │       │   ├── CaseList.tsx
│   │       │   ├── RiskFilterBar.tsx
│   │       │   └── VisitLogForm.tsx
│   │       ├── api.ts
│   │       └── AshaDashboard.tsx
│   ├── shared/
│   │   ├── components/             # buttons, inputs, cards — design system
│   │   ├── hooks/
│   │   │   ├── useOfflineQueue.ts
│   │   │   └── useVoicePlayback.ts
│   │   ├── lib/
│   │   │   ├── apiClient.ts        # axios/fetch wrapper, interceptors
│   │   │   ├── offlineDb.ts        # IndexedDB queue
│   │   │   └── idempotency.ts
│   │   └── types/
│   │       └── index.ts            # shared TS types (mirrors backend DTOs)
│   ├── store/
│   │   └── authStore.ts            # Zustand auth/session state
│   ├── i18n/
│   │   ├── locales/
│   │   │   ├── hi.json
│   │   │   ├── kn.json
│   │   │   └── en.json
│   │   └── i18n.ts
│   ├── styles/
│   │   └── globals.css             # Tailwind entry
│   └── main.tsx
├── public/
│   └── manifest.json                # PWA manifest
├── tests/
├── .env.example
├── tailwind.config.ts
├── tsconfig.json
├── vite.config.ts
└── package.json
```

### 4.3 AI Service — `matra-ai-service/` (Python + FastAPI)

```
matra-ai-service/
├── app/
│   ├── api/
│   │   └── v1/
│   │       ├── speech.py           # /transcribe, /speak
│   │       ├── vision.py           # /screen-eyelid, /screen-nail, /ultrasound
│   │       ├── report.py           # /generate-report (LLM orchestration)
│   │       └── triage.py           # /classify-risk
│   ├── core/
│   │   ├── config.py                # settings via pydantic-settings
│   │   ├── logging.py
│   │   └── security.py              # service-to-service auth
│   ├── models/
│   │   ├── vision/
│   │   │   ├── anaemia_classifier.py
│   │   │   ├── deficiency_classifier.py
│   │   │   └── ultrasound_parser.py
│   │   ├── speech/
│   │   │   ├── asr_client.py        # Bhashini/Whisper wrapper
│   │   │   └── tts_client.py
│   │   └── llm/
│   │       ├── prompts/
│   │       │   ├── report_generation.py
│   │       │   └── risk_triage.py
│   │       ├── llm_client.py
│   │       └── schema.py            # pydantic models enforcing structured output
│   ├── services/
│   │   ├── confidence.py            # confidence scoring + thresholding
│   │   ├── review_router.py         # routes low-confidence cases to review queue
│   │   └── orchestrator.py          # combines vision+speech+llm into final report
│   ├── schemas/                     # request/response pydantic schemas
│   ├── main.py                      # FastAPI app entrypoint
│   └── dependencies.py
├── tests/
│   ├── unit/
│   └── integration/
├── datasets/                        # (gitignored) local dataset refs
├── notebooks/                       # model experimentation, not production code
├── .env.example
├── requirements.txt
├── pyproject.toml
└── Dockerfile
```

---

## 5. Suggested Build Sequence

```
Step 1-2 (Foundation+Onboarding) → Step 3 (Speech ASR/TTS) → Step 4 (Symptom+Risk Triage)
→ Step 5 (Visual Diagnostics) → Step 6 (Ultrasound+Full Report) → Step 7 (Human Review Layer)
→ Step 8 (ASHA Dashboard) → Step 9 (Offline+Sync) → Step 10 (Schemes/Reminders/SOS)
→ Step 11 (Hardening+Pilot)
```

---

Companion docs (PDF, delivered separately): Requirements Document · PRD · System Design · Project Plan — use those for the *why*, use this for the *how* and *where the code goes*.
