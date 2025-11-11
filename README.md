# Questly - Full Starter Project (Postgres + Prisma + Redis)

Questly is a full-stack starter for a real-time quiz platform (like Kahoot) using:
- Frontend: React + Vite + Tailwind (Vite dev server)
- Backend: Node.js + Express + Socket.IO
- Database: PostgreSQL via Prisma ORM (use DB name `questly`)
- Cache: Redis (for game sessions / leaderboards)

This repo is configured for local development on Windows using **npm**.

## Quickstart (Windows)

1. Ensure Node.js (v18+), PostgreSQL, and Redis are installed (or use Neon/Upstash for hosted services).
2. Unzip this project and open PowerShell in the project folder.
3. Copy environment file example:
   ```powershell
   copy .env.example server\.env
   notepad server\.env
   ```
4. Edit `server/.env` with your DB and Redis credentials.
5. Install dependencies:
   ```powershell
   cd server
   npm install
   cd ../client
   npm install
   ```
6. Prisma setup and seed:
   ```powershell
   cd server
   npx prisma generate
   npx prisma migrate dev --name init
   node prisma/seed.js
   ```
7. Run servers:
   ```powershell
   # Backend
   cd server
   npm run dev

   # Frontend (new terminal)
   cd client
   npm run dev
   ```

Frontend at http://localhost:5173 and backend at http://localhost:4000

See `docs/` for API, sockets, ERD, and deployment instructions.
