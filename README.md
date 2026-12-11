<p align="center">
  <img src="./docs/rido-banner.svg" alt="RIDO — Autonomous Fleet AI Copilot Banner" width="100%" />
</p>

# RIDO — Autonomous Fleet AI Copilot & Logistics Platform

RIDO is a full-stack **MERN + OSRM/Leaflet** autonomous fleet planning, route optimization, deterministic cost modeling, and real-time dispatch platform structured strictly across the **Chitkara University `24CAI0303` (Back End Engineering)** evaluation milestones.

---

## Course Plan & Milestone Structure

| Folder | Assessment Milestone | Course Plan Lectures | Architecture & Key Deliverables |
| :--- | :--- | :--- | :--- |
| **[`CE1/`](./CE1)** | **Continuous Assessment-1** | **Lectures 1–24** | Pure HTML5, CSS3, ES6 JavaScript, HOFs (`map`/`filter`/`reduce`), JSON fleet catalogs, DOM manipulation, form validation, `localStorage` & `sessionStorage` state |
| **[`CE2/`](./CE2)** | **Continuous Assessment-2** | **Lectures 25–48** | Async JS (`fetch`, Promises, `async`/`await`), Node.js core (`fs`, `path`, Streams, EventEmitter), Express MVC REST APIs, JWT + `bcryptjs` auth, Multer uploads, MongoDB/Mongoose, Postman suites, and Intro to React (Vite/JSX/Props/`useState`) |
| **[`FE/`](./FE)** | **Final Assessment (Full Syllabus)** | **Lectures 49–60** | Full React 19 SPA (`BrowserRouter`, protected routes, `Context API`, `useEffect`, Axios, Tailwind CSS), Express MVC + MongoDB Atlas/Local hybrid persistence, 6 centralized audit & costing engines, Vercel serverless handler (`api/index.js`), Postman (`25/25`), and deterministic test suites |
| **[`docs/`](./docs)** | **Project Documentation** | **Reference** | Banner artwork, REST API specification, Viva defense guide, and Final Evaluation audit architecture |

---

## Core Backend Engines (`FE/`)

- **`RouteEngine`**: Prioritizes real OSRM / road distances & durations and cleanly separates **Driving Time** from **Total Trip Duration** (intermediate stops, loading/unloading, driver breaks).
- **`CostCalculationEngine`**: Transparent additive formula (`Energy Cost + Toll Cost + Driver Allowance + Maintenance Cost + Driver Earnings + Operational Overhead`) supporting EV (`kWh/km`) and ICE (`km/L`) fleets.
- **`FleetRecommendationEngine` & `DriverMatchingEngine`**: Enforces hard payload, availability, and cargo compatibility constraints before ranking and generating data-backed explanations.
- **`SavingsCalculationEngine`**: Dynamic `Savings = Baseline Trip Cost - Recommended Trip Cost` comparison with explicit baseline identification.
- **`AssignmentValidationEngine`**: Pre-dispatch validation on `POST /api/trips/assign` plus resource release on `POST /api/trips/:tripCode/complete`.

---

## Quick Start (`FE/`)

```bash
# 1. Start Express API (http://localhost:5000)
cd FE/backend
npm install
node server.js

# 2. Start React 19 SPA (http://localhost:3000)
cd FE/frontend
npm install
npm run dev
```

Run verification suites:

```bash
cd FE/backend
NODE_ENV=test node ../tests/test_audit_engines.js
node ../tests/test_api_endpoints.js
```
