<p align="center">
  <img src="docs/rido-banner.svg" alt="RIDO — Autonomous Fleet AI Copilot & Logistics Platform" width="100%" />
</p>

<h1 align="center">RIDO — Autonomous Fleet AI Copilot &amp; Logistics Platform</h1>

<p align="center">
  An end-to-end platform for intelligent fleet optimization, multi-stop route planning, deterministic cost modeling, and real-time dispatch management.
</p>

<p align="center">
  <a href="https://github.com/kunwar2021/RIDO/actions/workflows/backend-ci.yml"><img src="https://github.com/kunwar2021/RIDO/actions/workflows/backend-ci.yml/badge.svg?branch=main" alt="Backend CI Tests" /></a>
  <img src="https://img.shields.io/badge/Milestones-CE1%20%7C%20CE2%20%7C%20FE-f97316?style=flat-square" alt="Milestones CE1 CE2 FE" />
  <img src="https://img.shields.io/badge/Frontend-HTML5%20%7C%20React%2019%20%7C%20Tailwind-0f172a?style=flat-square" alt="Frontend Stack" />
  <img src="https://img.shields.io/badge/Backend-Node.js%20%7C%20Express%20MVC-10b981?style=flat-square" alt="Backend Stack" />
  <img src="https://img.shields.io/badge/Database-MongoDB%20%26%20Mongoose-15803d?style=flat-square" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Routing-OSRM%20%26%20Leaflet-0284c7?style=flat-square" alt="OSRM and Leaflet" />
</p>

<p align="center">
  <a href="#overview">Overview</a> &bull;
  <a href="#front-page">Front Page</a> &bull;
  <a href="#workspace-showcase">Showcase</a> &bull;
  <a href="#system-architecture">Architecture</a> &bull;
  <a href="#core-capabilities">Capabilities</a> &bull;
  <a href="#repository-milestones">Milestones</a> &bull;
  <a href="#getting-started">Getting Started</a> &bull;
  <a href="#documentation">Docs</a>
</p>

---

## Overview

**RIDO** brings multi-stop route planning, EV-vs-diesel fleet comparison, itemized trip unit economics, and live dispatch tracking into one responsive workspace. The repository tracks the complete engineering progression of the platform across three self-contained stages — **`CE1/`**, **`CE2/`**, and **`FE/`** — sharing one unified logistics domain.

---

## Front Page

<p align="center">
  <img src="docs/rido-front-page.png" alt="RIDO Front Page — Product Overview" width="100%" />
</p>

<p align="center">
  <em>RIDO Landing &amp; Product Overview — Plan routes, optimize fleet selection, and monitor live deliveries.</em>
</p>

---

## Workspace Showcase

<table>
  <tr>
    <td width="50%" align="center">
      <strong>Multi-Stop Route Optimizer &amp; EV Recommendation</strong>
      <br /><br />
      <img src="docs/rido-optimizer-preview.png" alt="RIDO Route Optimizer and EV Cost Breakdown" width="100%" />
      <br />
      <sub>OSRM highway corridor mapping, driving vs. total trip duration, transparent EV charging &amp; toll breakdown, and ranked fleet options.</sub>
    </td>
    <td width="50%" align="center">
      <strong>Control Tower — Fleet Roster &amp; Health Telemetry</strong>
      <br /><br />
      <img src="docs/rido-fleet-telemetry.png" alt="RIDO Fleet Roster and Vehicle Health Management" width="100%" />
      <br />
      <sub>Real-time availability, payload ratings, EV battery &amp; diesel fuel telemetry, health tracking, and CRUD fleet management.</sub>
    </td>
  </tr>
</table>

---

## System Architecture

```mermaid
flowchart LR
    subgraph Clients["Client Interfaces (CE1 · CE2 · FE)"]
        C1["CE1 Static Web App<br/>(HTML5 · ES6 · LocalStorage)"]
        C2["CE2 Client + Vite Intro<br/>(Fetch API · React Basics)"]
        C3["FE React 19 SPA<br/>(Router · Context · Axios · Tailwind)"]
    end

    subgraph API["Express MVC API & Serverless Gateway"]
        GW["REST Routes &amp; JWT Middleware<br/>(/api/auth · /api/fleet · /api/trips · /api/analytics)"]
        VAL["AssignmentValidationEngine<br/>Pre-Dispatch &amp; Completion Guards"]
    end

    subgraph Engines["Deterministic Optimization & Costing Core (FE)"]
        E1["RouteEngine<br/>Driving vs Total Duration"]
        E2["FleetRecommendationEngine<br/>&amp; DriverMatchingEngine"]
        E3["CostCalculationEngine<br/>EV kWh &amp; Diesel L Formulas"]
        E4["SavingsCalculationEngine<br/>Dynamic Baseline Delta"]
    end

    subgraph Data["External Routing & Persistence"]
        OSRM["OSRM &amp; Leaflet Corridor Tiles"]
        DB["MongoDB Atlas / Local Mongoose"]
    end

    C1 -. "Browser State" .-> OSRM
    C2 --> GW
    C3 --> GW
    GW --> OSRM
    GW --> E1 --> E2 --> E3 --> E4
    GW --> VAL --> DB
```

<details>
<summary><strong>Deterministic Formulas &amp; Unit Economics Specification</strong></summary>

1. **Trip Duration Separation (`RouteEngine`)**:
   - Uses live OSRM road distance and `drivingMinutes` wherever available (fallback `55 km/h` only when routing API data is unavailable).
   - `Total Trip Duration = Driving Time + Stop Dwell + Loading/Unloading + Mandatory Driver Breaks`.
2. **Itemized Cost Formula (`CostCalculationEngine`)**:
   - `Total Trip Cost = Energy Cost + Toll Cost + Driver Allowance + Maintenance Cost + Driver Earnings + Operational Overhead`
   - **EV Fleet**: Uses `(distanceKm / evRangePerCharge) * batteryKwh` (or `kWh/km`) multiplied by electricity tariff (`INR/kWh`).
   - **Diesel Fleet**: Uses `(distanceKm / mileageKmPerL)` multiplied by fuel price (`INR/L`).
3. **Payload Utilization &amp; Eligibility (`FleetRecommendationEngine`)**:
   - `Payload Utilization (%) = (Cargo Weight / Vehicle Capacity) × 100`
   - Automatically excludes unavailable vehicles/drivers, payload overloads, and cargo mismatches before ranking.
4. **Baseline Savings (`SavingsCalculationEngine`)**:
   - `Savings = Baseline Trip Cost - Recommended Trip Cost` dynamically computed against an explicit compliant baseline option.

</details>

---

## Core Capabilities

| Domain | What It Does |
| :--- | :--- |
| **Multi-Stop Route Engine** | Highway corridor routing with OSRM road distances, interactive Leaflet maps, intermediate waypoints, and separate tracking of driving time vs. total trip duration. |
| **Transparent Cost Modeling** | Itemized trip economics covering EV charging or diesel fuel, FASTag/tolls, driver allowance, maintenance, driver earnings, and operational overhead. |
| **Fleet &amp; Driver Matching** | Capacity utilization analysis, cargo-type compatibility, unit/driver availability checks, reliability scoring, and dynamic baseline cost-savings comparison. |
| **Dispatch &amp; Operations HQ** | Role-based workflows for companies, drivers, and admins; atomic trip assignment; telemetry updates; and fleet analytics dashboards. |
| **API &amp; Test Automation** | Modular REST endpoints, JWT authentication, file upload support, Postman collections, CI test workflows, and automated engine verification suites. |

---

## Repository Milestones

| Milestone | Scope | Stack | Docs |
| :--- | :--- | :--- | :--- |
| **[`CE1/`](./CE1)** | **Client-side web foundation** | Static multi-page app: HTML5, CSS3, ES6+ JavaScript, modular DOM orchestration, Leaflet route maps, JSON fleet catalog, `localStorage` persistence | [`CE1/README.md`](./CE1/README.md) |
| **[`CE2/`](./CE2)** | **Backend services &amp; full-stack API** | Node.js + Express (MVC), JWT + `bcryptjs` auth, MongoDB/Mongoose with population, Multer uploads, Node streams, Postman suites, React (Vite) scaffolding | [`CE2/README.md`](./CE2/README.md) |
| **[`FE/`](./FE)** | **Production React SPA &amp; engines** | React 19 (Router, Context API, Axios, Tailwind CSS) + Express APIs, six deterministic calculation engines, hybrid MongoDB persistence, serverless handler (`api/index.js`), integration tests | [`FE/README.md`](./FE/README.md) |
| **[`docs/`](./docs)** | **Specs &amp; architecture notes** | REST API contracts, calculation engine specifications, evaluation guides, and visual assets | [`FE Architecture`](./docs/FE_ARCHITECTURE_AND_AUDIT.md) |

---

## Directory Structure

```text
RIDO/
├── CE1/                         # Stage 1 — HTML5 / CSS3 / ES6 client application
│   ├── index.html               # Landing page, route optimizer, and live tracking UI
│   ├── admin-dashboard.html     # Fleet operations dashboard
│   ├── vehicles.json            # Fleet dataset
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
├── .github/workflows/           # Automated CI checks and health workflows
└── docs/                        # Banner, live UI screenshots, and technical guides
```

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | HTML5, CSS3, ES6+ JavaScript, React 19, Vite, React Router, Context API, Axios, Tailwind CSS, Leaflet.js |
| **Backend** | Node.js, Express.js (MVC), `jsonwebtoken`, `bcryptjs`, `express-validator`, `express-rate-limit`, Multer |
| **Database** | MongoDB Atlas or Local MongoDB via Mongoose ODM |
| **Routing &amp; Maps** | OSRM highway routing, OpenStreetMap tiles via Leaflet |
| **Quality &amp; Deployment** | Postman collections/CLI, Node.js assertion suites, GitHub Actions CI, Render, Vercel |

---

## Getting Started

Pick the milestone you want to run. Node.js and npm are required for `CE2` and `FE` (with MongoDB configured via `.env` from `.env.example`).

### `CE1` — Static Client

```bash
cd CE1
npx serve .
# Open http://localhost:3000 (or: python -m http.server 5500)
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
