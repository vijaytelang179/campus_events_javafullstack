# Deployment Guide

## Frontend
1. Build the React app:
   - cd frontend
   - npm install
   - npm run build
2. Deploy the generated dist folder to a static host such as Vercel, Netlify, or GitHub Pages.
3. Set the environment variable:
   - VITE_API_BASE_URL=https://your-backend-url/api

## Backend
1. Build the Spring Boot app:
   - cd events
   - ./mvnw clean package
2. Deploy the generated JAR from target/ to a server such as Render, Railway, Fly.io, or Azure App Service.
3. Set environment variables:
   - PORT=8080
   - DB_URL=jdbc:mysql://your-db-host:3306/your-db-name?useSSL=true&serverTimezone=UTC
   - DB_USERNAME=your-db-user
   - DB_PASSWORD=your-db-password

## Notes
- The frontend now reads the API base URL from VITE_API_BASE_URL.
- The backend now reads the database and port settings from environment variables.
