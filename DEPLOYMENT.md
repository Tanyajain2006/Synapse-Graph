# Synapse Deployment Guide

This guide will help you deploy the Synapse full-stack application.

## 1. Backend (Spring Boot) - Deploy to Railway or Render

The backend is configured for Docker-based deployment.

### **Railway (Recommended)**
1.  Connect your GitHub repository to [Railway](https://railway.app/).
2.  Add a new service from the repository, pointing to the `backend/` directory.
3.  Set the following **Environment Variables**:
    - `APP_CORS_ALLOWED_ORIGINS`: Set this to your production frontend URL (e.g., `https://synapse-frontend.vercel.app`).
4.  Railway will automatically detect the `Dockerfile` in the `backend/` folder and build/deploy your service.

### **Render**
1.  Connect your GitHub repository to [Render](https://render.com/).
2.  Create a new **Web Service**.
3.  Set the **Root Directory** to `backend`.
4.  Select **Docker** as the runtime.
5.  Set the environment variable `APP_CORS_ALLOWED_ORIGINS` as described above.

---

## 2. Frontend (React) - Deploy to Vercel

The frontend is built with Vite and is ready for static deployment.

1.  Connect your GitHub repository to [Vercel](https://vercel.com/).
2.  Add a new project and select the `frontend/` directory as the root.
3.  Set the following **Environment Variable** during the build process:
    - `VITE_API_BASE_URL`: Set this to your production backend URL (e.g., `https://synapse-backend.up.railway.app/api`).
4.  Vercel will build and deploy your React app.

---

## 3. Post-Deployment Check

1.  Once both are deployed, ensure that the backend URL in the frontend's environment variables is correct.
2.  Ensure that the frontend URL in the backend's `APP_CORS_ALLOWED_ORIGINS` is correct.
3.  Test the upload functionality and verify that the graph is generated and interactive.

## Local Testing for Deployment

You can test the Docker build locally:

```bash
cd backend
docker build -t synapse-backend .
docker run -p 8080:8080 -e APP_CORS_ALLOWED_ORIGINS=http://localhost:5173 synapse-backend
```
