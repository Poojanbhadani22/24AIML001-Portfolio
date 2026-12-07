# 24AIML001-Portfolio

## Deploy to Vercel

Import this repository as a single Vercel project using the repository root as the project root. The root `vercel.json` builds the Vite frontend and routes `/api` requests to the Express backend.

Add these environment variables in the Vercel project settings:

- `MONGO_URI`: your MongoDB Atlas connection string.
- `JWT_SECRET`: a long, random secret used to sign login tokens.

`FRONTEND_URL` is only needed if the API is called from a different origin; requests from this deployment use the same origin. For local development, create `backend/MongoDB/task-manager/.env` with `MONGO_URI` and `JWT_SECRET`. The frontend uses `http://localhost:3000` locally and `/api` on Vercel.