# RIDO — Milestone 1 (`CE1`)

**Stage:** Client-Side Web Application (HTML5, CSS3, ES6+ JavaScript, Browser Storage)

---

## Overview

`CE1` is the foundational frontend implementation of **RIDO**, built with vanilla HTML, CSS, and modular ES6+ JavaScript with zero server dependency. It provides an interactive logistics landing experience, route planner, fleet catalog view, simulated dispatch workflows, and admin dashboard backed by JSON data and browser storage.

## Key Features

- **Modular ES6 Architecture (`js/`):** Dedicated modules for configuration, location handling, route optimization, fleet state, analytics, map visualization, UI rendering, and utilities.
- **Interactive Route & Fleet UI:** Multi-stop route builder, cargo & weight inputs, truck/driver recommendation cards, and dark/light admin views (`index.html`, `admin-dashboard.html`, `admin-login.html`).
- **Client-Side Persistence:** Reads vehicle specifications from `vehicles.json` and persists user state and trips via `localStorage` and `sessionStorage` (`js/storage.js`, `js/state.js`).
- **Form Validation & Events:** Dynamic DOM updates, form validation feedback, modal previews, and telemetry views.

## Directory Structure

```text
CE1/
├── index.html             # Main landing & route optimizer interface
├── admin-dashboard.html   # Fleet management dashboard view
├── admin-login.html       # Portal login screen
├── style.css / admin.css  # Application & dashboard stylesheets
├── script.js              # Entry script
├── vehicles.json          # Initial vehicle catalog JSON
├── assets/ & images/      # Visual assets, vehicle photos & driver portraits
└── js/                    # Modular vanilla JS engines & UI helpers
```

## Run Locally

```bash
cd CE1
npx serve .
# Alternative: python -m http.server 5500
```
