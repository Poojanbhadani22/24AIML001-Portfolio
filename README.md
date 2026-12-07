# 24AIML001-Portfolio

## Deploy to Vercel

Deploy the frontend and API as two Vercel projects from this repository:

1. Create a Vercel project with the root directory set to `Frontend`. Vercel detects Vite; use `npm run build` and `dist` if prompted.
2. Create another Vercel project with the root directory set to `backend/MongoDB/task-manager`. Vercel detects the functions in `api/`.
3. In the backend project's Vercel environment variables, add:
   - `MONGO_URI`: your MongoDB Atlas connection string.
   - `JWT_SECRET`: a long, random secret used to sign login tokens.
   - `FRONTEND_URL`: the deployed frontend's origin, for example `https://your-frontend-project.vercel.app` (no trailing slash).
4. After the backend has a deployment URL, add `VITE_API_URL` to the frontend project's Vercel environment variables. Set it to the backend URL followed by `/api`, for example `https://your-backend-project.vercel.app/api`, then redeploy the frontend.

Vercel assigns the backend's `PORT`; do not set it in Vercel. For local backend development, copy `backend/MongoDB/task-manager/.env.example` to `.env` in that directory and set the variables there. The local API defaults to port `5000`.