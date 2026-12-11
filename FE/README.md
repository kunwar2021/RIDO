# RIDO — Final Evaluation (`FE`)

**Course:** `24CAI0303` — Back End Engineering (Lectures 49–60 — Full Syllabus)
**Milestone:** Full-Stack MERN + React 19 SPA + 6 Centralized Logistics Engines + Vercel Serverless Deployment

---

## Syllabus Coverage (Lectures 49–60 & Full Stack)

- **Advanced React & SPA Routing (L49–53):** Conditional rendering, dynamic keys, `useEffect()` API synchronization, `BrowserRouter`, `Routes`, nested & protected route guards (`frontend/src/App.jsx`, `frontend/src/components/ProtectedRoute.jsx`).
- **Global State, Axios & Tailwind CSS (L54–57):** React Context API (`AuthContext.jsx`), centralized Axios client with JWT interceptors (`frontend/src/services/api.js`), Tailwind CSS responsive dashboards, Login/Register/Quick-Test auth UI.
- **Full-Stack Express + MongoDB Integration (L58–60):** Protected JWT flows, rate limiting, CORS, hybrid MongoDB Atlas / local fallback (`backend/config/db.js`), Vercel serverless entry (`api/index.js`, `vercel.json`), and Postman verification.

## Centralized Deterministic Calculation Engines (`FE/backend/services/`)

1. **`RouteEngine.js`** — Uses live OSRM road distances & driving durations (`drivingMinutes`), adds stop dwell, loading/unloading, and mandatory breaks (`totalDurationMinutes`), with explicit fallback (`55 km/h`) only if OSRM is unavailable.
2. **`CostCalculationEngine.js`** — Additive trip total: `Energy Cost + Toll Cost + Driver Allowance + Maintenance Cost + Driver Earnings + Operational Overhead` for both EV (`kWh/km`) and Diesel (`km/L`) fleets.
3. **`DriverMatchingEngine.js`** — Checks driver availability, conflict-free status, license match, rating, on-time rate, and pickup ETA.
4. **`FleetRecommendationEngine.js`** — Enforces hard operational constraints (availability, payload capacity, cargo compatibility, range) before scoring and building factual explanations.
5. **`SavingsCalculationEngine.js`** — Computes `Savings = Baseline Trip Cost - Recommended Trip Cost` dynamically against an explicit comparison vehicle/baseline.
6. **`AssignmentValidationEngine.js`** — Re-validates capacity, compatibility, and availability before `POST /api/trips/assign`, prevents duplicate assignments, and releases resources on `POST /api/trips/:tripCode/complete`.

## Quick Start & Tests

```bash
# Terminal 1 — Backend (http://localhost:5000)
cd FE/backend
npm install
node server.js

# Terminal 2 — React Frontend (http://localhost:3000)
cd FE/frontend
npm install
npm run dev

# Run deterministic engine & live API verification suites
cd FE/backend
NODE_ENV=test node ../tests/test_audit_engines.js
node ../tests/test_api_endpoints.js
```
