# Farm Expense & Profit Tracker

Simple full-stack web app for farmers to track expenses, income, and profit.

## Tech Stack

- Frontend: React (Vite), Recharts
- Backend: Node.js, Express
- Database: MongoDB (Mongoose)
- Auth: JWT

## Features

- Sign up and log in
- Add, edit, and delete expense/income entries
- Categories for expenses and income
- Daily/weekly/monthly spending summary
- Expense category pie chart
- Profit auto-calculation (`income - expenses`)
- Time tracking (hours per entry + total hours)
- Per-user data isolation (each user sees only own data)
- Responsive UI for mobile and desktop

## Project Structure

- `backend`: Express API + MongoDB models
- `frontend`: React app

## Setup

### 1) Backend

```bash
cd backend
npm install
copy .env.example .env
```

Update `.env` values as needed:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/farm_tracker
JWT_SECRET=replace_with_a_long_secret_key
```

Run backend:

```bash
npm run dev
```

### 2) Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on Vite default URL (usually `http://localhost:5173`).

Backend runs on `http://localhost:5000`.

## API Endpoints

- `POST /api/auth/signup`
- `POST /api/auth/login`
- `GET /api/entries` (protected)
- `POST /api/entries` (protected)
- `PUT /api/entries/:id` (protected)
- `DELETE /api/entries/:id` (protected)
- `GET /api/entries/summary` (protected)

