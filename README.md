# FuelGo — Prototype (Java backend + Vite frontend)

This is a minimal prototype for your **FuelGo** idea: emergency fuel & roadside support.

## Structure
- `backend/` — Spring Boot (Java) REST API on port 8080
- `frontend/` — Vite + React frontend (dev server default port 5173)

## Run backend
Requirements: Java 17+, Maven
```bash
cd backend
mvn spring-boot:run
```

## Run frontend
Requirements: Node 18+
```bash
cd frontend
npm install
npm run dev
```

Frontend expects backend at `http://localhost:8080/api` by default. To change, set `VITE_API_URL` in `.env`.

This prototype includes:
- Simple POST `/api/request-fuel` to send requests
- In-memory "orders" list at GET `/api/orders`
- Minimal UI with yellow (amber) color scheme as requested.

This is a starting point — to make production ready you'll need authentication, real geolocation & routing, payment, provider dispatching, and secure deployment.
