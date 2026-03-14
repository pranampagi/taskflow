# TaskFlow

A full-stack task management app built with FastAPI, React, and PostgreSQL.

## Quick Start

```bash
docker compose --profile dev up --build
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs
- PostgreSQL: localhost:5432

## Run Without Docker

### Prerequisites

- Python 3.12+
- Node.js 22+
- PostgreSQL running on localhost:5432

### Backend

```bash
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
# Set DATABASE_URL=postgresql://postgres:postgres@localhost:5432/taskflow
uvicorn app.main:app --reload --port 8000
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

The frontend dev server proxies `/api` to `http://localhost:8000`.

## Production

```bash
docker compose --profile production up --build
```

- Frontend: http://localhost:80

## Project Structure

```
backend/       FastAPI app
frontend/      React + Vite app
docker-compose.yml
```

## API Endpoints

| Method | Path             | Description     |
|--------|------------------|-----------------|
| GET    | /items           | List items      |
| POST   | /items           | Create item     |
| GET    | /items/{id}      | Get item        |
| PUT    | /items/{id}      | Update item     |
| DELETE | /items/{id}      | Delete item     |
| GET    | /health          | Health check    |
