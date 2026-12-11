<p align="center">
  <img src="docs/rido-banner.svg" alt="RIDO — Autonomous Fleet AI Copilot & Logistics Platform" width="100%" />
</p>

<h1 align="center">RIDO — Autonomous Fleet AI Copilot &amp; Logistics Platform</h1>

<p align="center">
  An end-to-end platform for intelligent fleet optimization, multi-stop route planning, deterministic cost modeling, and real-time dispatch management.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Milestones-CE1%20%7C%20CE2%20%7C%20FE-f97316?style=for-the-badge" alt="Milestones CE1 CE2 FE" />
  <img src="https://img.shields.io/badge/Frontend-HTML5%20%7C%20React%2019%20%7C%20Tailwind-0f172a?style=for-the-badge" alt="Frontend Stack" />
  <img src="https://img.shields.io/badge/Backend-Node.js%20%7C%20Express%20MVC-10b981?style=for-the-badge" alt="Backend Stack" />
  <img src="https://img.shields.io/badge/Database-MongoDB%20%26%20Mongoose-15803d?style=for-the-badge" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Routing-OSRM%20%26%20Leaflet-0284c7?style=for-the-badge" alt="OSRM and Leaflet" />
</p>

<p align="center">
  <a href="#overview">Overview</a> &bull;
  <a href="#front-page">Front Page</a> &bull;
  <a href="#core-capabilities">Capabilities</a> &bull;
  <a href="#repository-milestones">Milestones</a> &bull;
  <a href="#architecture">Architecture</a> &bull;
  <a href="#tech-stack">Tech Stack</a> &bull;
  <a href="#getting-started">Getting Started</a> &bull;
  <a href="#documentation">Docs</a>
</p>

---

## Overview

**RIDO** brings multi-stop route planning, EV-vs-diesel fleet comparison, itemized trip unit economics, and live dispatch tracking into a single responsive workspace. The repository preserves the platform's complete evolution across three progressive stages — **`CE1`**, **`CE2`**, and **`FE`** — unified under one shared domain model and visual identity.

---

## Front Page

<p align="center">
  <img src="docs/rido-front-page.png" alt="RIDO Platform Front Page" width="100%" />
</p>

<p align="center">
  <em>RIDO Landing &amp; Product Overview — Navigation across Product Overview, Route Optimizer, Fleet Telemetry, and Operations HQ.</em>
</p>

---

## Core Capabilities

| Domain | What It Does |
| :--- | :--- |
| **Multi-Stop Route Engine** | Computes highway corridors using OSRM road distances, interactive Leaflet maps, intermediate waypoints, and separate tracking of driving time vs. total trip duration. |
| **Transparent Cost Modeling** | Breaks down trip costs into energy or fuel (`kWh/km` for EV, `km/L` for diesel), FASTag/tolls, driver allowance, maintenance, driver earnings, and operational overhead. |
| **Fleet &amp; Driver Matching** | Evaluates payload utilization, cargo-type compatibility, unit/driver availability, driver rating and on-time score, and dynamic baseline cost-savings comparisons. |
| **Dispatch &amp; Operations HQ** | Supports role-based portals for companies, drivers, and admins with atomic trip assignment, telemetry updates, and analytics dashboards. |
| **API &amp; Test Automation** | Provides modular REST endpoints, JWT authentication, file upload support, Postman collections, and automated verification suites. |

---

## Repository Milestones

| Milestone | Scope | Stack | Docs |
| :--- | :--- | :--- | :--- |
| **[`CE1/`](./CE1)** | **Client-side web foundation** | Static multi-page app: HTML5, CSS3, ES6+ JavaScript, modular DOM orchestration, Leaflet route maps, JSON fleet catalog, `localStorage` persistence | [`CE1/README.md`](./CE1/README.md) |
| **[`CE2/`](./CE2)** | **Backend services &amp; full-stack API** | Node.js + Express (MVC), JWT + `bcryptjs` auth, MongoDB/Mongoose with population, Multer uploads, Node streams, Postman suites, React (Vite) scaffolding | [`CE2/README.md`](./CE2/README.md) |
| **[`FE/`](./FE)** | **Production React SPA &amp; optimization engines** | React 19 (Router, Context API, Axios, Tailwind CSS) + Express APIs, six deterministic calculation engines, hybrid MongoDB persistence, serverless handler (`api/index.js`), integration tests | [`FE/README.md`](./FE/README.md) |
| **[`docs/`](./docs)** | **Specs &amp; architecture notes** | REST API contracts, calculation engine specifications, evaluation guides, and visual assets | [`FE Architecture`](./docs/FE_ARCHITECTURE_AND_AUDIT.md) |

---

## Architecture

```text
RIDO/
├── CE1/                         # Stage 1 — HTML5 / CSS3 / ES6 client application
│   ├── index.html               # Landing page, route optimizer, and live tracking UI
│   ├── admin-dashboard.html     # Fleet operations dashboard
│   ├── vehicles.json            # Static fleet dataset
│   └── js/                      # UI, state, storage, fleet, and map modules
│
├── CE2/                         # Stage 2 — Express REST API + React intro
│   ├── backend/                 # MVC server, auth, models, routes, uploads
│   ├── frontend/                # API-connected HTML/JS client
│   ├── react-frontend/          # Initial React + Vite UI
│   ├── postman/                 # Collections and environment files
│   └── tests/                   # Endpoint test runners
│
├── FE/                          # Stage 3 — React 19 SPA + calculation engines
│   ├── api/                     # Serverless handler (Vercel bridge)
│   ├── backend/
│   │   ├── config/              # Environment, database, logistics config
│   │   ├── controllers/         # Auth, fleet, trip, analytics, upload
│   │   ├── models/              # Mongoose schemas: User, Vehicle, Trip
│   │   └── services/            # Route, Cost, Fleet, Driver, Savings, Validation engines
│   ├── frontend/                # React 19 + Vite + Tailwind + Router + Context
│   ├── postman/                 # Full API collection and environment
│   └── tests/                   # Engine unit tests and live API integration suites
│
└── docs/                        # Banner, front-page preview, and technical guides
```

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | HTML5, CSS3, ES6+ JavaScript, React 19, Vite, React Router, Context API, Axios, Tailwind CSS, Leaflet.js |
| **Backend** | Node.js, Express.js (MVC), `jsonwebtoken`, `bcryptjs`, `express-validator`, `express-rate-limit`, Multer |
| **Database** | MongoDB Atlas or Local MongoDB via Mongoose ODM |
| **Routing &amp; Maps** | OSRM highway routing, OpenStreetMap tiles via Leaflet |
| **Quality &amp; Deployment** | Postman collections/CLI, Node.js assertion suites, GitHub Actions, Render, Vercel |

---

## Getting Started

Pick the milestone you want to run. Node.js and npm are required for `CE2` and `FE` (with MongoDB configured via `.env` from `.env.example`).

### `CE1` — Static Client

```bash
cd CE1
npx serve .
# Open http://localhost:3000
# Alternative: python -m http.server 5500
```

### `CE2` — Express API + Client

```bash
cd CE2
cp .env.example .env             # Configure MongoDB URI & JWT secret
cd backend
npm install
npm start                        # API runs on http://localhost:5000
```

### `FE` — React 19 SPA + Express Engines

```bash
# Terminal 1 — Backend (http://localhost:5000)
cd FE
cp .env.example .env             # Configure MongoDB URI & JWT secret
cd backend
npm install
node server.js

# Terminal 2 — Frontend (http://localhost:3000)
cd FE/frontend
npm install
npm run dev
```

### Run Verification Suites (`FE`)

```bash
cd FE/backend
NODE_ENV=test node ../tests/test_audit_engines.js
node ../tests/test_api_endpoints.js
```

---

## Documentation

- **[REST API Documentation](./docs/API_DOCUMENTATION.md)** — Authentication, fleet CRUD, route optimization, and trip dispatch endpoints.
- **[Calculation Engines &amp; Architecture](./docs/FE_ARCHITECTURE_AND_AUDIT.md)** — Deterministic formulas for route duration, EV/ICE costing, recommendation ranking, savings, and assignment validation.
- **[Viva &amp; Evaluation Reference](./docs/EVALUATION_2_VIVA_GUIDE.md)** — System walkthrough and backend design overview.
