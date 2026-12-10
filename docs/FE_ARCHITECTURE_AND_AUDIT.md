# RIDO — Final Evaluation Architecture & Audit Fixes (`FE/`)

## Centralized Backend Engines (`FE/backend/services/` & `FE/backend/config/logisticsConfig.js`)

| Engine | Responsibility |
| :--- | :--- |
| `RouteEngine` | Uses live OSRM / Google Routes distances & durations (`drivingMinutes`), separates stop dwell, loading/unloading, and mandatory driver breaks (`totalDurationMinutes`), with clearly labeled fallback speed (`55 km/h`) only when live duration is unavailable. |
| `CostCalculationEngine` | Additive trip formula: `Total Trip Cost = Energy Cost + Toll Cost + Driver Allowance + Maintenance Cost + Driver Earnings + Operational Overhead`. Supports EV (`kWh/km` & tariff) and ICE (`km/L` & fuel price) with zero hidden amounts. |
| `FleetRecommendationEngine` | Hard-excludes unavailable vehicles/drivers, payload overloads, cargo incompatibilities, and range limits; scores compliant fleet cleanly and emits deterministic calculation-backed explanations. |
| `DriverMatchingEngine` | Validates driver availability, certification, active-trip conflicts, rating, on-time rate, and pickup ETA. |
| `SavingsCalculationEngine` | Dynamic `Savings = Baseline Trip Cost - Recommended Trip Cost` against an explicit alternative vehicle or highway benchmark. |
| `AssignmentValidationEngine` | Pre-dispatch validation on `POST /api/trips/assign` preventing invalid weights, unavailable vehicles/drivers, cargo mismatches, and duplicate assignments, plus trip release on `POST /api/trips/:tripCode/complete`. |
