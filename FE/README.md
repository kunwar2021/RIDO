# RIDO — Milestone 3 (`FE`)

**Stage:** Production Full-Stack React 19 SPA & Centralized Calculation Engines

---

## Overview

`FE` represents the complete full-stack **RIDO** platform: a responsive **React 19 + Tailwind CSS + Vite** single-page application integrated with an **Express.js + MongoDB** backend driven by six deterministic calculation engines, full assignment validation, serverless deployment support, and automated unit/integration test suites.

## Centralized Backend Engines (`backend/services/`)

| Engine | Responsibility |
| :--- | :--- |
| **`RouteEngine.js`** | Uses live OSRM road distance and driving duration (`drivingMinutes`), adds stop dwell, loading/unloading, and driver breaks (`totalDurationMinutes`), with a clear fallback (`55 km/h`) only if external routing is unavailable. |
| **`CostCalculationEngine.js`** | Computes `Total Trip Cost = Energy Cost + Toll Cost + Driver Allowance + Maintenance Cost + Driver Earnings + Operational Overhead` across EV (`kWh/km`) and Diesel (`km/L`) fleets. |
| **`DriverMatchingEngine.js`** | Evaluates driver availability, active-trip conflicts, certification compatibility, rating, on-time rate, and pickup ETA. |
| **`FleetRecommendationEngine.js`** | Filters out unavailable units, overloaded trucks, incompatible cargo vehicles, and range violations before ranking and generating transparent metric-based explanations. |
| **`SavingsCalculationEngine.js`** | Computes dynamic `Savings = Baseline Trip Cost - Recommended Trip Cost` against an explicit comparison vehicle/baseline. |
| **`AssignmentValidationEngine.js`** | Enforces atomic pre-dispatch checks (`POST /api/trips/assign`), prevents duplicate assignments, and releases resources upon completion (`POST /api/trips/:tripCode/complete`). |

## Frontend Architecture (`frontend/`)

- **React 19 + Vite + Tailwind CSS:** Preserves the complete visual identity, interactive corridor maps (Leaflet + OSRM), dark/light operational dashboards, and responsive layouts.
- **SPA Routing & State (`src/`):** Client-side navigation via `react-router-dom` with protected role routes, global auth state via Context API (`AuthContext.jsx`), and centralized Axios interceptors (`src/services/api.js`).

## Run Locally & Test

```bash
# Terminal 1 — Backend (http://localhost:5000)
cd FE/backend
npm install
node server.js

# Terminal 2 — React Frontend (http://localhost:3000)
cd FE/frontend
npm install
npm run dev

# Automated Verification
cd FE/backend
NODE_ENV=test node ../tests/test_audit_engines.js
node ../tests/test_api_endpoints.js
```
