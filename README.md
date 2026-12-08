# 24AIML001-Portfolio

## Deploy to Vercel

Import this repository as a single Vercel project and set the Vercel project root to the repository root (`./`), not `Frontend` or `backend/MongoDB/task-manager`. The root `vercel.json` configures separate Vercel services for the frontend and backend and routes `/api/*` requests to the Express backend. If the Vercel folder picker asks for a directory, select the top-level repository folder.

Add these environment variables in the Vercel project settings:

- `MONGO_URI`: your MongoDB Atlas connection string.
- `JWT_SECRET`: a long, random secret used to sign login tokens.

`FRONTEND_URL` is only needed if the API is called from a different origin; requests from this deployment use the same origin. For local development, copy `backend/MongoDB/task-manager/.env.example` to `backend/MongoDB/task-manager/.env` and replace its placeholders. Do not commit the `.env` file. Vercel supplies `PORT`, so set only `MONGO_URI` and `JWT_SECRET` in Vercel. The frontend uses `http://localhost:3000` locally and `/api` on Vercel.