# RIDO — Intelligent Fleet Optimization & Logistics Operations Platform

Fresh, clean full-stack **MERN (MongoDB, Express, React, Node.js)** project structure with the complete RIDO UI and all features.

## Folder Structure

- `frontend/` — Vite + React 19 application (`React Router`, `Context API`, `Axios`, `Leaflet`, `Tailwind`)
- `backend/` — Node.js + Express MVC REST API (`JWT`, `bcrypt`, `Multer`, `Mongoose`, rate limiting, validation, in-memory fallback)
- `uploads/` — Document & Proof-of-Delivery uploads directory

## Run Locally

```powershell
# Terminal 1 — Express Backend (port 5000)
cd backend
node server.js

# Terminal 2 — React Frontend (port 3000)
cd frontend
npm run dev
```

Or build the React frontend for production and serve everything from port `5000`:

```powershell
npm run build
npm start
```

## Demo Credentials

- **Admin / Company:** `admin@rido.in` / `Admin@123` or `admin@transindia.in` / `Company@123`
- **Driver:** `driver.rajinder@transindia.in` / `Driver@123`
