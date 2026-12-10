<p align="center">
  <img src="./docs/rido-banner.svg" alt="RIDO — Autonomous Fleet AI Copilot Banner" width="100%" />
</p>

# RIDO — Intelligent Fleet Optimization & Logistics Operations Platform

RIDO is a full-stack **MERN + OSRM/Leaflet** autonomous fleet planning, route optimization, cost modeling, and real-time dispatch platform organized cleanly by academic evaluation milestone.

---

## Evaluation Folders

| Folder | Milestone | Summary | Live / Stack |
| :--- | :--- | :--- | :--- |
| **[`CE2/`](./CE2)** | **Continuous Evaluation 2** | MVC Express APIs, JWT auth, MongoDB/Mongoose schemas, Node.js runtime diagnostics, HTML/CSS/JS UI, early `react-frontend/` scaffold, and Streamlit AI assistant | Node.js, Express, MongoDB, HTML/JS, Render (`rido-90qc.onrender.com`) |
| **[`FE/`](./FE)** | **Final Evaluation** | Full React 19 UI conversion, Vercel serverless Express API handler (`api/index.js`), 6 centralized deterministic logistics & costing engines, MongoDB Atlas/Local hybrid persistence, audit test suite, and updated Postman collection | React 19, Vite, Tailwind, Express 5, OSRM, Leaflet, MongoDB Atlas (`rido-react-website.vercel.app`) |
| **[`docs/`](./docs)** | **Documentation** | REST API documentation, viva preparation guide, and Final Evaluation audit & engine architecture notes | Markdown Specs |

---

## What Changed in Final Evaluation (`FE/`)

1. **Full React 19 Frontend (`FE/frontend/`)**: Preserved the entire RIDO UI, animations, interactive Leaflet/OSRM corridor maps, and modals while unifying state & API calls via Axios (`src/services/api.js`).
2. **Centralized Calculation Engines (`FE/backend/services/`)**:
   - **Route Engine**: Real OSRM / Google Routes duration prioritized over fixed average speed, distinguishing **Driving Time** vs **Total Trip Duration** (stops + loading/unloading + driver breaks).
   - **Cost Engine**: Exact transparent additive formula (`Energy Cost + Toll Cost + Driver Allowance + Maintenance Cost + Driver Earnings + Operational Overhead`) supporting both EV (`kWh/km`) and Diesel (`km/L`) fleets.
   - **Fleet & Driver Recommendation Engine**: Excludes unavailable units/drivers, overloaded vehicles, and incompatible cargo; scores and explains recommendations strictly from computed metrics.
   - **Savings Engine**: Dynamic `Baseline Trip Cost - Recommended Trip Cost` with explicit baseline identification.
   - **Assignment Validation Engine**: Atomic pre-dispatch verification (`POST /api/trips/assign`) and completion release (`POST /api/trips/:tripCode/complete`).
3. **Testing & Postman (`FE/tests/`, `FE/postman/`)**:
   - `tests/test_audit_engines.js` — unit & HTTP integration validation across all 6 engines (`9/9` passing)
   - `tests/test_api_endpoints.js` — live REST endpoint suite (`14/14` passing)
   - Updated Postman collection & environment (`25/25` verified)

---

## Quick Start (Final Evaluation — `FE/`)

```bash
# 1. Backend
cd FE/backend
npm install
node server.js

# 2. Frontend (separate terminal)
cd FE/frontend
npm install
npm run dev
```

Run the audit test suite:

```bash
cd FE/backend
NODE_ENV=test node ../tests/test_audit_engines.js
```
