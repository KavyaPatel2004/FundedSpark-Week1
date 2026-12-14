# FundedSpark

Week 1 Public Portal & Authentication Security Hub monorepo.

## Folder Structure

- `client/` — Vite + React + Tailwind CSS + Lucide Icons
  - `src/api/` — HTTP client and Auth API methods
  - `src/assets/` — Brand SVG assets
  - `src/components/common/` — Reusable UI components (`Navbar`, `Footer`, `Button`, `Input`, `Modal`, `Alert`, `FormCard`)
  - `src/context/` — `AuthContext` managing JWT and `localStorage` session persistence
  - `src/hooks/` — `useAuth` hook
  - `src/pages/` — `HomePage`, `LoginPage`, `RegisterPage`, `ForgotPasswordPage`, `DashboardPage`
- `server/` — Express + MongoDB (Mongoose) + Bcrypt + JWT
  - `src/config/` — MongoDB Atlas M0 connection setup (`db.js`)
  - `src/controllers/` — Health & Auth controllers
  - `src/middleware/` — JWT verification (`protect`) & error handling
  - `src/models/` — Mongoose `User` schema with Bcrypt (10 salt rounds) pre-save hook
  - `src/routes/` — `/api/health` and `/api/auth/*` routes
  - `src/utils/` — JWT generator (24h expiry) and input validators

## Setup & Running Locally

1. Install dependencies:
   ```bash
   npm run install:all
   ```
2. Configure `server/.env` (copy from `server/.env.example`) with your MongoDB Atlas M0 `MONGO_URI` and `JWT_SECRET`.
   - For local testing without an Atlas URI, `USE_IN_MEMORY_DB=true` in `server/.env` uses `mongodb-memory-server`.
3. Start both client and server concurrently:
   ```bash
   npm run dev
   ```
   - Client: `http://localhost:5173`
   - Server: `http://localhost:5050` (configured in `server/.env`)
   - Health check: `GET http://localhost:5050/api/health`

## API Endpoints

- `GET /api/health` — Returns `{ status: 'ok', timestamp }` (200 OK)
- `POST /api/auth/register` — Creates user (`name`, `email`, `password` >= 8 chars, `country`), hashes password with Bcrypt (10 rounds), returns `{ token, user }` (201) or 400 on duplicate email / invalid input
- `POST /api/auth/login` — Validates hash, issues 24h JWT, returns `{ token, user }` (200) or 401 on invalid credentials
- `POST /api/auth/forgot-password` — Issues password reset token (200)
- `GET /api/auth/me` — Returns authenticated user profile (Bearer JWT)

## Testing

```bash
npm run test:server
```
A Postman collection is also included in `FundedSpark-Week1.postman_collection.json`.
