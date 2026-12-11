# RIDO — Milestone 2 (`CE2`)

**Stage:** Backend Engineering & Full-Stack Integration (Node.js, Express.js, MongoDB, JWT, React Intro)

---

## Overview

`CE2` extends **RIDO** with a structured **Node.js + Express MVC** backend, MongoDB/Mongoose data models, role-based JWT authentication, file upload support, API test automation via Postman, and an introductory Vite + React workspace.

## Key Features

- **Express MVC REST API (`backend/`):** Structured controllers, routes, middleware, validation (`express-validator`), and rate limiting.
- **Authentication & Security:** Password hashing with `bcryptjs`, stateless JWT tokens, and role-protected endpoints.
- **MongoDB & Mongoose Layer:** Persistent `User`, `Vehicle`, and `Trip` schemas with relational `.populate()` queries and automatic connection handling.
- **Node.js Core Utilities (`backend/core/`):** File system, path, streams/buffers (CSV export), and event-loop diagnostics.
- **Multer File Uploads:** Support for Proof-of-Delivery (POD) and fleet media uploads.
- **React Component Scaffold (`react-frontend/`):** Modular Vite + React setup introducing JSX components, props, state hooks, and controlled forms.
- **Postman & Automated Checks (`postman/`, `tests/`):** Pre-configured collections and assertion scripts for API verification.

## Directory Structure

```text
CE2/
├── backend/         # Node.js + Express MVC REST API + Mongoose models + JWT + Multer
├── frontend/        # API-integrated HTML/CSS/JS client
├── react-frontend/  # Vite + React modular component app
├── postman/         # Postman collections & environment templates
├── tests/           # API integration & verification scripts
└── docs/            # Milestone reference documentation
```

## Run Locally

```bash
cd CE2/backend
npm install
npm start
# Server listens on http://localhost:5000
```
