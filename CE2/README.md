# RIDO — Continuous Evaluation 2 (`CE2`)

**Course:** `24CAI0303` — Back End Engineering (Lectures 25–48)
**Milestone:** Node.js, Express.js REST API, JWT Auth, MongoDB/Mongoose, Postman, & Intro to React (Vite)

---

## Syllabus Coverage (Lectures 25–48)

- **Async JS & REST Consumption (L25–30):** Promises, `async`/`await`, Fetch API integration, JSON error handling (`frontend/js/`, `js/api_service.js`).
- **Node.js Core & Express.js MVC (L31–40):** Event loop, `fs`/`path`/Streams/Buffers (`backend/core/`), HTTP lifecycle, Express routing, custom middleware, validation (`express-validator`), JWT + `bcryptjs` authentication, role-based protected routes, Multer file uploads, and Postman test automation (`backend/`, `postman/`, `tests/`).
- **MongoDB & Mongoose (L41):** MongoDB Atlas + Mongoose schemas, models, validation, and `.populate()` relationships (`backend/models/`).
- **Introduction to React (L42–48):** Vite + React starter architecture, JSX fundamentals, reusable functional components, props, `useState`, and controlled forms (`react-frontend/`).

## Structure

```text
CE2/
├── backend/         # Node.js + Express MVC REST API + Mongoose models + JWT + Multer
├── frontend/        # Vanilla JS / HTML client wired to Express APIs
├── react-frontend/  # React (Vite) component introduction (Lectures 42-48)
├── postman/         # Postman collections & environments
├── tests/           # Endpoint & evaluation test scripts
└── docs/            # Evaluation 2 API & Viva guides
```

## Run Locally

```bash
cd CE2/backend
npm install
npm start
```
