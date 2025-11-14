# Event Scheduler (MySQL + Node + React)

## Setup

### 1) Database (MySQL)

- Install MySQL and create database:
  CREATE DATABASE event_app;
  USE event_app;
- Run SQL schema file:
  mysql -u root -p event_app < backend/sql/schema_mysql.sql

### 2) Backend

- cd backend
- copy .env.example -> .env and fill values
- npm install
- npm run dev
  Backend runs on http://localhost:5000

### 3) Frontend

- cd frontend
- create .env (optional) with VITE_API_BASE=http://localhost:5000/api
- npm install
- npm run dev
  Open shown Vite URL (usually http://localhost:5173)

## Notes

- JWT token stored in localStorage (for assignment simplicity).
- Use Postman to test endpoints before connecting frontend.
