# Orbital Sentinel 🛰️

> **Space Situational Awareness Dashboard**  
> Real-time satellite monitoring, AI-powered threat simulation, and mission analytics powered by LangGraph multi-agent orchestration and Groq LLMs.

[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react)](https://react.dev)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.141-009688?logo=fastapi)](https://fastapi.tiangolo.com)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql)](https://www.postgresql.org)
[![Three.js](https://img.shields.io/badge/Three.js-0.185-000000?logo=three.js)](https://threejs.org)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Configuration](#configuration)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Production Readiness](#production-readiness)
- [Future Roadmap](#future-roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## 🎯 Overview

**Orbital Sentinel** is a space situational awareness platform that combines real-time satellite tracking, AI-driven threat simulation, and mission analytics. Built for hackathons and demonstrations, it showcases:

- **Live satellite data** from the Union of Concerned Scientists (UCS) satellite database (3000+ satellites)
- **Multi-agent AI simulation** using LangGraph orchestration with Groq's `llama-3.3-70b` LLM
- **3D visualization** of Earth and orbital paths with Three.js/react-three-fiber
- **Real-time alerts** and analytics dashboards
- **RAG-powered knowledge base** for space mission queries using Chroma vector store

---

## ✨ Features

### Core Capabilities

- **Dashboard**: Real-time satellite counts, health metrics, and system status
- **Satellites**: Paginated table view of 3000+ satellites with status, orbit, and health data
- **Simulation**: AI-powered threat scenarios (solar storms, collisions, space debris) with:
  - Multi-agent analysis (impact, cascade, recovery, earth impact, traffic, oracle predictions)
  - Database state mutation (damages satellites realistically)
  - Timeline generation and risk scoring
- **Alerts**: In-session alert feed with visual/audio notifications
- **Analytics**: Live charts (satellite health, mission risk distribution) + mock time-series placeholders
- **Replay**: Playback of the most recent simulation with timeline scrubbing and controls
- **Knowledge Base**: RAG query endpoint over PDF documentation

### Technical Highlights

- **LangGraph Multi-Agent Pipeline**: 9 specialized AI agents coordinated by a supervisor (impact, cascade, explain, recovery, report, oracle, earth, advisor, traffic)
- **PostgreSQL Backend**: SQLAlchemy 2 with psycopg v3, init script for UCS data import
- **Abort-Safe Frontend**: All network requests support cancellation via AbortController
- **Production Error Boundary**: React Error Boundary catches render crashes
- **Responsive 3D Scene**: Earth with day/night textures, clouds, satellites with orbital paths

---

## 🏗️ Architecture

### High-Level Flow

```
User → Vite Dev Server (React SPA) → FastAPI Backend → PostgreSQL
                  ↓                         ↓
            Three.js 3D Scene       LangGraph AI Agents → Groq LLM
                                           ↓
                                    Chroma Vector Store (RAG)
```

### Backend Layers

```
main.py (FastAPI app)
  └── api/v1/router.py (mounts module routers)
       ├── modules/health/router.py       → /api/v1/health
       ├── modules/satellite/router.py    → /api/v1/satellites
       └── modules/simulation/router.py   → /api/v1/simulation
  └── api/routes/knowledge.py             → /api/v1/knowledge
```

### Frontend Structure

```
src/
  ├── pages/          → Route components (DashboardHome, Simulation, Analytics, etc.)
  ├── components/     → UI components (alerts/, analytics/, replay/, 3D scene)
  ├── hooks/          → Custom hooks (useSimulation, useAnalytics, useAlerts, etc.)
  ├── context/        → React Context (AlertsProvider, SimulationProvider)
  ├── lib/            → API client (axios), utilities
  └── constants/      → Mock data, satellite seed data
```

---

## 🛠️ Tech Stack

### Frontend
- **React 19** + **Vite 8** (build tool)
- **React Router 7** (routing)
- **Tailwind CSS 4** (styling)
- **Three.js 0.185** + **@react-three/fiber** + **@react-three/drei** (3D visualization)
- **Recharts 3** (charts)
- **Framer Motion 12** (animations)
- **Axios 1.19** (HTTP client)
- **Oxlint** (linter)

### Backend
- **FastAPI 0.141** (web framework)
- **Uvicorn 0.52** (ASGI server)
- **PostgreSQL 16** + **SQLAlchemy 2.0** + **psycopg 3.3** (database)
- **Pydantic 2.13** + **pydantic-settings 2.14** (validation, config)
- **LangGraph 1.2** + **LangChain 1.3** + **langchain-groq 1.1** (AI orchestration)
- **Chroma 1.5** + **sentence-transformers 5.6** + **pypdf 6.14** (RAG vector store)
- **Pandas 3.0** + **openpyxl 3.1** (UCS Excel import)
- **Loguru 0.7** (logging)

---

## 📦 Installation

### Prerequisites
- **Node.js 18+** (frontend)
- **Python 3.11+** (backend)
- **PostgreSQL 16+** (database)
- **Groq API Key** (LLM access)

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/orbital-sentinel.git
cd orbital-sentinel
```

### 2. Frontend Setup
```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Frontend will start at `http://localhost:5173`.

### 3. Backend Setup

#### Create Virtual Environment
```bash
cd backend
python -m venv .venv

# Windows
.venv\Scripts\activate

# Linux/macOS
source .venv/bin/activate
```

#### Install Dependencies
```bash
pip install -r requirements.txt
```

#### Configure Environment
```bash
# Copy example and fill in your values
cp .env.example .env
```

Edit `backend/.env`:
```env
DATABASE_URL=postgresql://user:password@localhost:5432/orbital_sentinel
GROQ_API_KEY=your_groq_api_key_here
SECRET_KEY=your_secret_key_change_in_production
DEBUG=False
```

See [Configuration](#configuration) for all available options.

#### Initialize Database
```bash
# Start PostgreSQL and create database
createdb orbital_sentinel

# Import UCS satellite data
python import_satellites.py

# Generate initial satellite health/status
python generate_status.py
```

The `import_satellites.py` script reads `UCS-Satellite-Database 5-1-2023.xlsx` (included) and populates the `satellites` table with 3000+ real satellites.

#### Run Backend Server
```bash
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
```

Backend API will start at `http://localhost:8000`. API docs at `http://localhost:8000/docs`.

---

## ⚙️ Configuration

### Environment Variables

#### Backend (`backend/.env`)

| Variable | Type | Default | Required | Description |
|----------|------|---------|----------|-------------|
| `APP_NAME` | str | `"Orbital Sentinel API"` | No | Application name |
| `APP_VERSION` | str | `"1.0.0"` | No | API version |
| `HOST` | str | `"0.0.0.0"` | No | Server bind host |
| `PORT` | int | `8000` | No | Server port |
| `DEBUG` | bool | `True` | No | Debug mode (set to `False` in production) |
| `DATABASE_URL` | str | `""` | **Yes** | PostgreSQL connection string. Format: `postgresql://user:password@host:port/database`. Auto-converts to `postgresql+psycopg://` for psycopg v3. |
| `SECRET_KEY` | str | `""` | **Yes** | Secret key for session/security (change in production). Accepts env key `SECRET` or `SECRET_KEY`. |
| `GROQ_API_KEY` | str | `""` | **Yes** | Groq API key for LLM access (required for simulations) |
| `GEMINI_API_KEY` | str | `""` | No | Google Gemini API key (optional, not currently used) |

#### Frontend (optional)

Create `.env` at project root (optional):
```env
VITE_API_BASE_URL=http://127.0.0.1:8000/api/v1
```

If omitted, frontend defaults to `http://127.0.0.1:8000/api/v1`.

---

## 🚀 Usage

### Development Workflow

1. **Start backend** (in `backend/` with venv active):
   ```bash
   uvicorn app.main:app --reload
   ```

2. **Start frontend** (in project root):
   ```bash
   npm run dev
   ```

3. **Navigate** to `http://localhost:5173`

### Running Simulations

1. Navigate to **Simulation** page
2. Select threat type: `solar_storm`, `collision`, or `space_debris`
3. Select severity: `low`, `medium`, `high`, or `critical`
4. Click **Run Simulation** → confirm the warning dialog
5. **⚠️ Warning**: Simulations are **destructive** (mutate satellite status in DB) and **consume Groq API credits** (9 LLM calls per run)

### Viewing Analytics

- **Dashboard**: Overview cards + 3D Earth scene
- **Satellites**: Full table with pagination
- **Analytics**: Live health/risk charts + mock time-series placeholders
- **Alerts**: In-session alerts (cleared on refresh)
- **Replay**: After running a simulation, navigate to Replay to playback the timeline

### Knowledge Base (RAG)

Query space mission documentation via `POST /api/v1/knowledge/query`:
```bash
curl -X POST http://localhost:8000/api/v1/knowledge/query \
  -H "Content-Type: application/json" \
  -d '{"question": "What are the risks of solar storms?", "top_k": 3}'
```

---

## 📚 API Documentation

### Base URL
```
http://localhost:8000/api/v1
```

### Endpoints

#### Health
| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/health/` | Health check (returns `{"status":"healthy"}`) |

#### Satellites
| Method | Path | Query Params | Description |
|--------|------|--------------|-------------|
| `GET` | `/satellites` | - | List all satellites (unpaginated) |
| `GET` | `/satellites/paginated` | `limit`, `offset` | Paginated satellite list for table view |
| `GET` | `/satellites/stats` | - | Aggregate counts: `{total, by_status, healthy}` |
| `GET` | `/satellites/health-top` | `limit` (default 5) | Top N satellites by health score |
| `GET` | `/satellites/risk-distribution` | - | Mission risk pie chart data: `[{name, value}]` |
| `GET` | `/satellites/{satellite_id}` | - | Get single satellite by ID |
| `POST` | `/satellites` | - | Create new satellite (body: `SatelliteCreate` schema) |
| `DELETE` | `/satellites/{satellite_id}` | - | Delete satellite by ID |

#### Simulation
| Method | Path | Body | Description |
|--------|------|------|-------------|
| `POST` | `/simulation/simulate` | `{threat, severity}` | **Run AI simulation** (destructive, paid). Returns `SimulationResponse` with timeline, AI analysis, cascade effects, oracle scenarios, earth impact, traffic analysis. |

**Threat types**: `solar_storm`, `collision`, `space_debris`  
**Severity levels**: `low`, `medium`, `high`, `critical`

#### Knowledge Base (RAG)
| Method | Path | Body | Description |
|--------|------|------|-------------|
| `POST` | `/knowledge/query` | `{question, top_k}` | Query RAG knowledge base over PDF docs |

### Response Schemas

#### `SimulationResponse`
```json
{
  "threat": "solar_storm",
  "severity": "high",
  "risk_score": 75,
  "affected_satellites": 45,
  "communication_loss": 30,
  "gps_accuracy_loss": 25,
  "estimated_recovery_hours": 48,
  "affected_systems": ["GPS", "Communications", "Weather"],
  "cascade_effects": [
    {"level": 1, "event": "Initial impact", "severity": "high"}
  ],
  "oracle_scenarios": [
    {"scenario": "Best case", "risk": 20, "recovery_hours": 24, "success_probability": "85%"}
  ],
  "earth_impact": {
    "regions": ["North America", "Europe"],
    "services": ["GPS navigation", "Satellite communications"],
    "estimated_people_affected": 500000000,
    "economic_loss_billion_usd": 2.5,
    "risk_level": "HIGH"
  },
  "traffic_analysis": {
    "orbit": "LEO",
    "collision_risk": "MEDIUM",
    "traffic_density": "HIGH",
    "estimated_close_approaches": 15,
    "recommendation": "Increase monitoring"
  },
  "timeline": [
    {"minute": 0, "event": "Threat detected"},
    {"minute": 15, "event": "Systems degradation begins"}
  ],
  "recommendation": "Implement emergency protocols",
  "ai_analysis": {
    "threat": "solar_storm",
    "severity": "high",
    "impact": "Widespread satellite disruption",
    "explanation": "Geomagnetic disturbances affect LEO satellites",
    "recovery": "48-72 hours with active mitigation",
    "report": "Full multi-agent analysis report",
    "advisor": "Deploy backup systems immediately"
  }
}
```

---

## 📁 Project Structure

```
orbital-sentinel/
├── backend/
│   ├── .env.example           # Environment template
│   ├── requirements.txt       # Python dependencies (exact pins)
│   ├── import_satellites.py   # UCS Excel → DB import script
│   ├── generate_status.py     # Generate health/status for satellites
│   ├── UCS-Satellite-Database 5-1-2023.xlsx  # UCS dataset
│   └── app/
│       ├── main.py            # FastAPI app entry
│       ├── agents/            # LangGraph multi-agent system
│       │   ├── supervisor.py  # Agent orchestration
│       │   ├── llm.py         # Groq LLM setup
│       │   ├── state.py       # MissionState schema
│       │   └── *_agent.py     # 9 specialized agents
│       ├── api/
│       │   ├── v1/router.py   # Main API router
│       │   └── routes/knowledge.py  # RAG endpoint
│       ├── core/
│       │   ├── config.py      # Settings (pydantic-settings)
│       │   └── logger.py      # Loguru setup
│       ├── database/
│       │   ├── session.py     # SQLAlchemy engine/session
│       │   └── init_db.py     # DB initialization
│       ├── modules/
│       │   ├── health/        # Health check endpoint
│       │   ├── satellite/     # Satellite CRUD + analytics
│       │   │   ├── router.py
│       │   │   ├── service.py
│       │   │   ├── schemas.py
│       │   │   ├── models.py
│       │   │   └── status.py
│       │   └── simulation/    # AI simulation
│       │       ├── router.py
│       │       ├── service.py
│       │       ├── schemas.py
│       │       ├── models.py
│       │       └── database_service.py
│       └── rag/
│           ├── retriever.py   # Chroma vector store + embeddings
│           └── ingest.py      # PDF ingestion script (orphaned)
├── src/                       # React frontend
│   ├── main.jsx               # Entry (React 19 + Router)
│   ├── App.jsx                # Route definitions
│   ├── assets/
│   │   ├── models/Satellite.glb       # 3D satellite model
│   │   └── textures/                  # Earth day/night/clouds/normal maps
│   ├── components/
│   │   ├── alerts/            # Alert system UI
│   │   ├── analytics/         # Chart components
│   │   ├── replay/            # Replay player UI
│   │   ├── ErrorBoundary.jsx  # Production error boundary
│   │   ├── SpaceScene.jsx     # Three.js Earth + satellites
│   │   ├── Satellite.jsx      # Orbiting satellite component
│   │   └── ...                # Dashboard, sidebar, modals
│   ├── context/
│   │   ├── AlertsProvider.jsx       # Alerts state + toast stack
│   │   └── SimulationProvider.jsx   # Simulation result sharing (Replay)
│   ├── hooks/
│   │   ├── useSimulation.js   # Simulation API + safety guard
│   │   ├── useAnalytics.js    # Analytics data (live + mock)
│   │   ├── useAlerts.js       # Alert context consumer
│   │   ├── useSatellites.js   # Satellite table pagination
│   │   └── useReplay.js       # Replay playback logic
│   ├── lib/
│   │   ├── api.js             # Axios client + all API functions
│   │   └── replayTransform.js # Simulation → Replay event mapping
│   ├── pages/
│   │   ├── Home.jsx           # Landing placeholder (/)
│   │   ├── DashboardHome.jsx  # Main dashboard (/dashboard)
│   │   ├── SatellitesList.jsx # Satellite table (/satellites)
│   │   ├── Simulation.jsx     # Threat simulation UI
│   │   ├── Alerts.jsx         # Alert feed page
│   │   ├── Analytics.jsx      # Analytics dashboard
│   │   ├── Replay.jsx         # Replay page
│   │   └── NotFound.jsx       # 404 page
│   └── constants/             # Mock data + seed satellites
├── datasets/
│   └── UCS-Satellite-Database 5-1-2023.xlsx  # Original UCS dataset
├── package.json               # Frontend dependencies
├── vite.config.js             # Vite config
├── tailwind.config.js         # Tailwind CSS config
└── README.md                  # This file
```

---

## 🎯 Production Readiness

### ✅ Completed

- [x] Production Error Boundary (React)
- [x] Loading/error states surfaced in Analytics
- [x] Abort-safe network requests (all hooks use AbortController)
- [x] Single-request safety guard on Simulation (useRef in-flight check)
- [x] Confirmation dialog before destructive simulation
- [x] Clean build (oxlint passes, vite build exits 0)
- [x] Backend compiles (py_compile passes)
- [x] Exact-pinned dependencies (backend/requirements.txt)
- [x] Environment variable documentation
- [x] .gitignore covers chroma_db (new tracked artifacts remain for cleanup)
- [x] Emoji removed from backend logs (Windows Unicode fix)

### ⚠️ Known Limitations

#### Security
- **CORS wide open**: `allow_origins=["*"]` + `allow_credentials=True` in `main.py:31`. This combination is rejected by browsers and insecure. Lock to known origins before production.
- **No authentication/authorization**: All endpoints are public. `app/core/security.py` exists but is unused.
- **Secrets in .env**: `SECRET_KEY`, API keys, and DB password live in `backend/.env` (gitignored but not externalized). Use a secret manager (AWS Secrets Manager, HashiCorp Vault) in production.
- **DEBUG=True default**: Set to `False` in production.

#### Data & State
- **Simulation mutates DB**: `/simulation/simulate` damages satellite records (sets status to WARNING/CRITICAL, reduces health_score). This is intentional for demo realism but means repeated runs degrade the dataset. Re-import UCS data or restore from backup to reset.
- **No simulation history**: Only the most recent simulation is kept (in-memory via SimulationContext, lost on refresh). Persistent replay requires a `simulations` table.
- **Chroma DB tracked**: `backend/chroma_db/**/*.bin` and `chroma.sqlite3` are git-tracked (4 files, ~MB). Now gitignored but should be `git rm -r --cached backend/chroma_db/` in a future cleanup.

#### Performance
- **Large bundle**: Single JS chunk is 1.9 MB (538 KB gzip). No code-splitting. Consider lazy-loading routes.
- **8K Earth textures**: ~21 MB of images (day/night/clouds/normal maps). Consider lower-res or progressive loading.
- **Model weights at import**: `app/rag/retriever.py` loads HuggingFace embeddings at import time (slow cold start, network dependency). Move to lazy init.
- **No React.memo**: Only 2 components use `useMemo`/`useCallback`. Profile and optimize hot paths if needed.

#### Data Completeness
- **Mock analytics**: `threatTrend`, `alertFrequency`, `solarActivity` charts and mission-score cards remain mock (documented in `useAnalytics.js`). Require historical time-series tables.
- **Alerts are session-scoped**: Cleared on refresh. No persistent alert history or WebSocket live feed.
- **SpaceScene ignores currentEvent**: Replay passes `currentEvent` prop but the 3D scene doesn't react to it (pre-existing no-op).

#### Code Hygiene
- **Dead code**: 5 orphaned pages (`CountryImpact.jsx`, `Dashboard.jsx`, `Landing.jsx`, `MissionAdvisor.jsx`, `OrbitalTraffic.jsx`) + 8 Landing-chain components ship in the bundle. Consider removing or wiring.
- **Orphaned backend modules**: `app/utils/*`, `app/websocket/*`, `app/rag/ingest.py`, `app/modules/simulation/{cascade.py,cascade_service.py}` are dead (zero imports). Safe to delete.
- **Inconsistent API responses**: 4 endpoints return raw dicts with no `response_model` (health-top, risk-distribution, DELETE satellite, health, knowledge/query, root). Add Pydantic schemas for consistency.
- **Root requirements.txt obsolete**: Duplicates `backend/requirements.txt` with unpinned versions + unused deps (`alembic`, `openai`, `anthropic`, `faiss-cpu`). Recommend deletion.
- **UCS xlsx duplicated**: `backend/UCS-Satellite-Database 5-1-2023.xlsx` and `datasets/UCS-Satellite-Database 5-1-2023.xlsx` both tracked (1.4 MB each). Deduplicate.
- **Unused frontend dep**: `react-countup` (in package.json) is never imported.

### 🔒 Pre-Production Checklist

Before deploying to production:

1. **Lock down CORS** (`backend/app/main.py`):
   ```python
   allow_origins=["https://yourdomain.com"],  # specific origins only
   allow_credentials=False,  # or True with explicit origins, never "*"
   ```

2. **Externalize secrets**:
   - Use environment variables from a secret manager (AWS Secrets Manager, etc.)
   - Never commit `.env` files
   - Rotate `SECRET_KEY` and API keys

3. **Set `DEBUG=False`** in production `.env`

4. **Add authentication**:
   - Implement JWT or OAuth2 (FastAPI has built-in support)
   - Wire `app/core/security.py` or create auth middleware
   - Protect `/simulation/simulate` endpoint (expensive/destructive)

5. **Database backups**:
   - Set up automated PostgreSQL backups
   - Document restore procedure (simulations are destructive)

6. **Code splitting** (frontend):
   ```javascript
   // In App.jsx, lazy-load route components
   const Simulation = lazy(() => import('./pages/Simulation'));
   ```

7. **Optimize bundle**:
   - Consider lower-res Earth textures or progressive loading
   - Remove orphaned pages/components or defer to future

8. **API rate limiting**:
   - Add rate limits to `/simulation/simulate` (expensive Groq calls)
   - Consider request throttling middleware

9. **Monitoring & logging**:
   - Set up error tracking (Sentry, etc.)
   - Monitor Groq API usage/costs
   - Database query performance monitoring

10. **Untrack Chroma DB**:
    ```bash
    git rm -r --cached backend/chroma_db/
    git commit -m "Untrack Chroma vector DB artifacts"
    ```

---

## 🗺️ Future Roadmap

### Near-Term Improvements

- [ ] **Persistent simulation history**: Add `simulations` table, link to `simulation_id` in Replay
- [ ] **WebSocket alerts**: Real-time alert feed (infrastructure exists: `app/websocket/connection_manager.py` is orphaned, needs wiring)
- [ ] **Historical analytics**: Time-series tables for threat trends, alert frequency, solar activity
- [ ] **Authentication**: JWT-based auth with user roles (admin, viewer)
- [ ] **Batch simulation**: Queue multiple simulations, run asynchronously
- [ ] **Export reports**: PDF/CSV export of simulation results
- [ ] **Map view**: 2D map projection of satellite ground tracks

### Long-Term Vision

- [ ] **Live satellite telemetry**: Integrate real TLE (Two-Line Element) feeds from CelesTrak/Space-Track
- [ ] **Predictive analytics**: ML models for collision risk, solar storm impact
- [ ] **Multi-mission support**: Track specific missions (Starlink, ISS, etc.)
- [ ] **Collaborative mode**: Multi-user access with role-based permissions
- [ ] **Mobile app**: React Native companion app
- [ ] **Integration with external APIs**: NOAA space weather, NASA DONKI

### Tech Debt / Nice-to-Haves

- [ ] **TypeScript migration**: Add type safety to frontend
- [ ] **Unit tests**: Add Jest/Vitest tests for hooks, components, API functions
- [ ] **E2E tests**: Playwright tests for critical flows (simulation, alerts, replay)
- [ ] **Backend tests**: pytest suite for routers, services
- [ ] **Docker Compose**: Full-stack dev environment with PostgreSQL container
- [ ] **CI/CD**: GitHub Actions for lint, test, build, deploy
- [ ] **API versioning**: Migrate from `/api/v1` to `/api/v2` when breaking changes needed
- [ ] **Storybook**: Component library documentation

---

## 📊 Production Readiness Score

**Overall: 7/10** (Hackathon-ready, needs hardening for production)

| Category | Score | Notes |
|----------|-------|-------|
| **Functionality** | 9/10 | Core features work, AI simulation delivers complex results |
| **Code Quality** | 8/10 | Clean architecture, some dead code remains |
| **Security** | 4/10 | No auth, CORS wide open, secrets in .env |
| **Performance** | 6/10 | Large bundle, no code-splitting, HF model loads at import |
| **Scalability** | 5/10 | Single-server, no caching, simulation is synchronous/blocking |
| **Monitoring** | 3/10 | Basic logging, no error tracking or metrics |
| **Documentation** | 8/10 | Comprehensive README, inline code comments |
| **Testing** | 2/10 | No automated tests (manual verification only) |

### Strengths
- Solid architecture (layered backend, clean React patterns)
- Real satellite data + impressive AI simulation
- Error boundaries and abort-safe requests
- Comprehensive documentation

### Weaknesses
- Security gaps (no auth, open CORS)
- No persistent simulation history
- Large bundle size
- Missing tests

**Recommendation**: Deploy to a **demo/staging environment** for showcases and user feedback. Address security concerns before public production deployment.

---

## 🤝 Contributing

This project was built for a hackathon. Contributions are welcome!

### Development Setup

1. Fork the repo
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Follow the [Installation](#installation) steps
4. Make your changes
5. Run linters:
   ```bash
   # Frontend
   npm run lint

   # Backend (optional: add flake8/black)
   cd backend && python -m py_compile app/**/*.py
   ```
6. Commit your changes (`git commit -m 'Add amazing feature'`)
7. Push to the branch (`git push origin feature/amazing-feature`)
8. Open a Pull Request

### Code Style

- **Frontend**: Follow existing React patterns, use functional components + hooks
- **Backend**: Follow FastAPI conventions, use router/service/schema layering
- **Commits**: Use conventional commits (`feat:`, `fix:`, `docs:`, `refactor:`, etc.)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **UCS Satellite Database**: Union of Concerned Scientists for satellite data
- **Groq**: LLM API access for AI simulations
- **Three.js / react-three-fiber**: 3D visualization framework
- **LangChain / LangGraph**: Multi-agent orchestration
- **FastAPI**: Modern Python web framework
- **Vite**: Lightning-fast frontend tooling

---

## 📞 Contact

For questions, issues, or demo requests:

- **GitHub**: [yourusername/orbital-sentinel](https://github.com/yourusername/orbital-sentinel)
- **Issues**: [Submit an issue](https://github.com/yourusername/orbital-sentinel/issues)

---

**Built with ❤️ for space exploration and AI-powered mission control.**
