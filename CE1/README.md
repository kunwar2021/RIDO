# RIDO — Continuous Evaluation 1 (`CE1`)

**Course:** `24CAI0303` — Back End Engineering (Lectures 1–24)
**Milestone:** Pure Client-Side Web Application (HTML5, CSS3, Modern ES6 JavaScript, DOM, LocalStorage)

---

## Syllabus Coverage (Lectures 1–24)

- **JavaScript Fundamentals (L1–10):** `var` / `let` / `const`, type conversion, arithmetic & logical operators, loops, function declarations & expressions, arrow functions, lexical scope, and arrays (`js/config.js`, `js/utils.js`, `js/scenarios.js`).
- **Arrays, Higher-Order Functions & Objects (L11–16):** `map`, `filter`, `reduce`, `forEach`, `sort`, nested fleet/trip objects, destructuring, and static fleet datasets (`vehicles.json`, `js/fleet.js`, `js/analytics.js`).
- **DOM Manipulation, Events & Validation (L17–22):** `querySelector`, dynamic card rendering, form submission with `preventDefault()`, inline validation errors, and interactive modals (`index.html`, `admin-dashboard.html`, `js/ui.js`, `js/app.js`).
- **Browser Storage & ES6 Features (L23–24):** `localStorage` and `sessionStorage` persistence (`js/storage.js`, `js/state.js`), template literals, spread/rest operators, default parameters.

## Structure

```text
CE1/
├── index.html             # Primary Logistics & Route Optimizer UI
├── admin-dashboard.html   # Fleet Admin Dashboard view
├── admin-login.html       # Client-side Admin Login UI
├── style.css / admin.css  # Custom styling and responsive layout
├── script.js              # Entry script
├── vehicles.json          # Initial vehicle catalog JSON
├── assets/ & images/      # Vehicle, driver, and UI media assets
└── js/                    # Modular vanilla JS (optimizer, fleet, state, storage, map, ui)
```

## Run Locally

```bash
cd CE1
npx serve .
# or: python -m http.server 5500
```
