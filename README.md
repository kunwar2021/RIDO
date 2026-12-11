<p align="center">
  <img src="./docs/rido-banner.svg" alt="RIDO — Autonomous Fleet AI Copilot & Logistics Platform" width="100%" />
</p>

<h1 align="center">RIDO — Autonomous Fleet AI Copilot &amp; Logistics Platform</h1>

<p align="center">
  An end-to-end intelligent fleet optimization, multi-stop route planning, deterministic cost modeling, and dispatch management platform.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Stages-CE1%20%7C%20CE2%20%7C%20FE-f97316?style=for-the-badge" alt="Stages CE1 CE2 FE" />
  <img src="https://img.shields.io/badge/Frontend-HTML5%20%7C%20React%2019%20%7C%20Tailwind-0f172a?style=for-the-badge" alt="Frontend Stack" />
  <img src="https://img.shields.io/badge/Backend-Node.js%20%7C%20Express%20MVC-10b981?style=for-the-badge" alt="Backend Stack" />
  <img src="https://img.shields.io/badge/Database-MongoDB%20%26%20Mongoose-15803d?style=for-the-badge" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Routing-OSRM%20%26%20Leaflet-0284c7?style=for-the-badge" alt="OSRM and Leaflet" />
</p>

<p align="center">
  <a href="#front-page-preview">Front Page</a> &bull;
  <a href="#core-capabilities">Capabilities</a> &bull;
  <a href="#repository-milestones">Milestones (CE1 / CE2 / FE)</a> &bull;
  <a href="#architecture--directory-layout">Architecture</a> &bull;
  <a href="#getting-started">Getting Started</a> &bull;
  <a href="./docs/API_DOCUMENTATION.md">API Docs</a>
</p>

---

## Front Page Preview

<p align="center">
  <img src="./docs/rido-front-page.png" alt="RIDO Platform Front Page Preview" width="100%" />
</p>

> **Unified Experience:** Plan routes, compare EV and diesel fleet options, analyze transparent trip unit economics, and track active dispatches from one responsive workspace.

---

## Core Capabilities

| Domain | Capabilities |
| :--- | :--- |
| **Multi-Stop Route Engine** | Highway corridor computation with OSRM road distances, interactive Leaflet maps, intermediate waypoints, and separate tracking of driving time vs. total trip duration. |
| **Transparent Cost Modeling** | Itemized trip costing covering energy/fuel (`kWh/km` for EV or `km/L` for diesel), FASTag/tolls, driver allowance, maintenance, driver earnings, and operational overhead. |
| **Fleet & Driver Matching** | Capacity utilization analysis, cargo-type compatibility, availability enforcement, driver rating/on-time scoring, and baseline cost savings comparisons. |
| **Dispatch & Operations HQ** | Role-based workflows for companies, drivers, and admins, trip assignment lifecycle, telemetry status updates, and analytics dashboards. |
| **API & Test Automation** | Modular REST endpoints, JWT authentication, file upload handling, Postman collections, and automated verification suites. |

---

## Repository Milestones

The codebase is organized cleanly into three progressive project stages (`CE1`, `CE2`, `FE`) sharing a unified domain and interface:

| Milestone | Scope | Architecture & Stack | Documentation |
| :--- | :--- | :--- | :--- |
| **[`CE1/`](./CE1)** | **Client-Side Web Foundation** | Static multi-page web app built with HTML5, CSS3, ES6+ JavaScript, modular DOM orchestration, interactive route maps, JSON fleet catalogs, and browser `localStorage` persistence. | [`CE1/README.md`](./CE1/README.md) |
| **[`CE2/`](./CE2)** | **Backend Services & Full-Stack API** | Node.js & Express MVC backend, JWT + `bcryptjs` auth, MongoDB/Mongoose schemas & population, Multer uploads, Node stream utilities, Postman test suites, plus React (Vite) component scaffolding. | [`CE2/README.md`](./CE2/README.md) |
| **[`FE/`](./FE)** | **Production React SPA & Optimization Engines** | Full React 19 SPA (React Router, Context API, Axios, Tailwind CSS) paired with Express APIs, 6 centralized deterministic calculation engines, hybrid MongoDB persistence, serverless entry (`api/index.js`), and integration tests. | [`FE/README.md`](./FE/README.md) |
| **[`docs/`](./docs)** | **Specifications & Architecture Notes** | REST API contracts, system architecture specs, evaluation guides, and visual documentation assets. | [`FE Architecture`](./docs/FE_ARCHITECTURE_AND_AUDIT.md) |

---

## Architecture & Directory Layout

```text
RIDO/
├── CE1/                         # Stage 1 — Pure HTML5 / CSS3 / ES6 JS client application
│   ├── index.html               # Landing page, Route Optimizer & Live Tracking UI
│   ├── admin-dashboard.html     # Fleet operations dashboard view
│   ├── vehicles.json            # Fleet dataset
│   └── js/                      # Modular UI, state, storage, fleet & map scripts
│
├── CE2/                         # Stage 2 — Node.js / Express REST API & React intro
│   ├── backend/                 # Express MVC server, auth, models, routes, uploads
│   ├── frontend/                # API-connected HTML/JS client
│   ├── react-frontend/          # Initial React + Vite modular UI
│   ├── postman/                 # Postman collections & environment files
│   └── tests/                   # Endpoint test runner scripts
│
├── FE/                          # Stage 3 — Production React 19 SPA + Calculation Engines
│   ├── api/                     # Serverless deployment handler (Vercel bridge)
│   ├── backend/
│   │   ├── config/              # Environment, database & logistics configuration
│   │   ├── controllers/         # Auth, fleet, trip, analytics & upload controllers
│   │   ├── models/              # Mongoose schemas (User, Vehicle, Trip)
│   │   └── services/            # Route, Cost, Fleet, Driver, Savings & Validation engines
│   ├── frontend/                # React 19 + Vite + Tailwind + Router + Context SPA
│   ├── postman/                 # Full API collection & environment
│   └── tests/                   # Engine unit tests & live API integration suites
│
└── docs/                        # Project banner, front-page preview & technical guides
```

---

## Tech Stack

- **Frontend:** HTML5, CSS3, Modern JavaScript (ES6+), React 19, Vite, React Router, Context API, Axios, Tailwind CSS, Leaflet.js
- **Backend:** Node.js, Express.js (MVC), JWT (`jsonwebtoken`), `bcryptjs`, `express-validator`, `express-rate-limit`, Multer
- **Database:** MongoDB Atlas & Local MongoDB via Mongoose ODM
- **Routing & Mapping:** OSRM Highway Routing Engine, OpenStreetMap / Leaflet Tiles
- **Quality & Deployment:** Postman CLI / Collections, Node.js Assertion Suites, GitHub Actions, Render, Vercel

---

## Getting Started

Choose any milestone directory (`CE1`, `CE2`, or `FE`) depending on which stage you want to run locally.

### Option 1 — Run `CE1` (Static Client)

```bash
cd CE1
npx serve .
# Open http://localhost:3000 (or: python -m http.server 5500)
```

### Option 2 — Run `CE2` (Express API + Client)

```bash
cd CE2/backend
npm install
npm start
# API runs on http://localhost:5000 (configure .env from .env.example as needed)
```

### Option 3 — Run `FE` (Full React 19 SPA + Express Engines)

```bash
# Terminal 1 — Start Express Backend (http://localhost:5000)
cd FE/backend
npm install
node server.js

# Terminal 2 — Start React 19 Frontend (http://localhost:3000)
cd FE/frontend
npm install
npm run dev
```

### Run Automated Verification Suites (`FE`)

```bash
cd FE/backend
NODE_ENV=test node ../tests/test_audit_engines.js
node ../tests/test_api_endpoints.js
```

---

## Documentation Links

- **[REST API Documentation](./docs/API_DOCUMENTATION.md)** — Authentication, fleet CRUD, route optimization, and trip dispatch endpoints.
- **[Calculation Engines & Architecture](./docs/FE_ARCHITECTURE_AND_AUDIT.md)** — Deterministic formulas for route duration, EV/ICE costing, recommendation ranking, savings, and assignment checks.
- **[Viva & Evaluation Reference](./docs/EVALUATION_2_VIVA_GUIDE.md)** — System walkthrough and backend design overview.
