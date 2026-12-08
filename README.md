# 24AIML001-Portfolio

React (Vite) frontend + Express/MongoDB API. Deployed as two services:

- Frontend: Vercel
- Backend API: Render
- Database: MongoDB Atlas

## Frontend on Vercel

Import the repository and set **Root Directory** to `Frontend` (framework preset: Vite).
The `Frontend/vercel.json` file provides the SPA rewrite so client-side routes work on refresh.

Set this environment variable in the Vercel project (Production + Preview):

- `VITE_API_URL`: the public URL of the Render backend, e.g. `https://your-api.onrender.com`
  - No trailing slash. Do not append `/api`.

`VITE_API_URL` is baked in at build time, so redeploy after changing it.
Do **not** put `MONGO_URI`, `JWT_SECRET`, or `PORT` on Vercel; they belong on Render.

## Backend on Render

Create a **Web Service** from the same repository with:

- Root Directory: `backend/MongoDB/task-manager`
- Build Command: `npm install`
- Start Command: `npm start`

Environment variables:

- `MONGO_URI`: MongoDB Atlas connection string (see below)
- `JWT_SECRET`: a long, random secret used to sign login tokens
- `FRONTEND_URL`: the Vercel site URL, e.g. `https://24-aiml-001-portfolio.vercel.app` (no trailing slash)

`PORT` is provided by Render; do not set it.

## MongoDB Atlas

- Use a **database user** (Database Access) — not your Atlas account login.
- URL-encode special characters in the password (`@` → `%40`, `:` → `%3A`, `/` → `%2F`, `?` → `%3F`, `#` → `%23`, `%` → `%25`).
- Under Network Access, allow `0.0.0.0/0` (or Render's egress IPs) so Render can connect.

## Local development

```bash
npm install
npm run dev
```

The root `npm run dev` starts the frontend (5173), API (3000), and a local `mongod`.
For local backend config, copy `backend/MongoDB/task-manager/.env.example` to `.env` and fill it in. Never commit `.env`.

The frontend uses `http://localhost:3000` locally and `VITE_API_URL` (or `/api` fallback) in production.
