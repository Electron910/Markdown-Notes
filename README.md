# Markdown Notes App

A full-stack Markdown notes application with real-time split-screen preview,
JWT authentication, debounced auto-save, version history, tag management,
dark mode, and full-text search.

## Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React.js, react-markdown, Axios     |
| Backend  | Node.js, Express                    |
| Database | SQLite (via better-sqlite3)         |
| Auth     | JWT (jsonwebtoken + bcryptjs)       |

## Features

- Create, edit, delete, and pin notes
- Live split-screen Markdown preview
- Markdown toolbar with one-click formatting
- Debounced auto-save (800ms) + manual Ctrl+S
- JWT-based signup and login
- Full-text search using SQLite FTS5
- Tag system with color picker and per-tag filtering
- Version history with one-click restore (last 20 versions)
- Dark mode toggle persisted to localStorage
- Pagination on note list
- Rate limiting and Helmet security headers
- Responsive layout (mobile sidebar overlay)

## Project Structure

```
markdown-notes/
├── backend/
│   ├── migrations/init.sql
│   ├── src/
│   │   ├── config/database.js
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/response.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
└── frontend/
    ├── public/index.html
    ├── src/
    │   ├── api/
    │   ├── components/
    │   ├── context/
    │   ├── hooks/
    │   ├── styles/
    │   └── utils/
    ├── .env.example
    └── package.json
```

## Prerequisites

- Node.js >= 18
- npm >= 9

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/your-username/markdown-notes.git
cd markdown-notes
```

### 2. Backend setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:

```
PORT=5000
JWT_SECRET=replace_with_a_long_random_secret
JWT_EXPIRES_IN=7d
DB_PATH=./data/notes.db
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### 3. Run database migrations

Migrations run automatically on server start.
To run them manually:

```bash
npm run migrate
```

### 4. Start the backend

```bash
npm run dev
```

The API will be available at `http://localhost:5000`.

### 5. Frontend setup

```bash
cd ../frontend
npm install
cp .env.example .env
```

Edit `.env`:

```
REACT_APP_API_URL=http://localhost:5000/api
```

### 6. Start the frontend

```bash
npm start
```

The app will open at `http://localhost:3000`.

## API Reference

### Auth

| Method | Endpoint         | Description        | Auth |
|--------|------------------|--------------------|------|
| POST   | /api/auth/signup | Register           | No   |
| POST   | /api/auth/login  | Login              | No   |
| GET    | /api/auth/me     | Get current user   | Yes  |

### Notes

| Method | Endpoint                                    | Description         | Auth |
|--------|---------------------------------------------|---------------------|------|
| GET    | /api/notes                                  | List notes          | Yes  |
| POST   | /api/notes                                  | Create note         | Yes  |
| GET    | /api/notes/:id                              | Get note            | Yes  |
| PUT    | /api/notes/:id                              | Update note         | Yes  |
| DELETE | /api/notes/:id                              | Delete note         | Yes  |
| GET    | /api/notes/:id/versions                     | Version history     | Yes  |
| POST   | /api/notes/:id/versions/:versionId/restore  | Restore version     | Yes  |

**Query params for GET /api/notes:**

| Param  | Type   | Description                    |
|--------|--------|--------------------------------|
| search | string | Full-text search               |
| tagId  | string | Filter by tag ID               |
| page   | number | Page number (default: 1)       |
| limit  | number | Items per page (default: 20)   |

### Tags

| Method | Endpoint       | Description     | Auth |
|--------|----------------|-----------------|------|
| GET    | /api/tags      | List tags       | Yes  |
| POST   | /api/tags      | Create tag      | Yes  |
| DELETE | /api/tags/:id  | Delete tag      | Yes  |

## Database Schema

```sql
users         (id, username, email, password_hash, created_at, updated_at)
notes         (id, user_id, title, content, is_pinned, created_at, updated_at)
tags          (id, user_id, name, color, created_at)
note_tags     (note_id, tag_id)
note_versions (id, note_id, title, content, version_number, saved_at)
notes_fts     virtual FTS5 table mirroring notes
```

## Key Design Decisions

- **better-sqlite3 over sqlite3** — synchronous API eliminates callback
  complexity while remaining performant for a single-user notes app.
- **FTS5 virtual table with triggers** — full-text search is updated
  automatically on note insert/update/delete; no manual sync needed.
- **Debounced auto-save (800ms)** — balances responsiveness against
  API call volume; Ctrl+S flushes immediately.
- **Version history capped at 20** — prevents unbounded DB growth
  while giving enough history for practical use.
- **Tag colors stored as hex** — flexible, no enum migration needed
  when adding new palette options.
- **JWT in localStorage** — acceptable trade-off for a demo app;
  production would use httpOnly cookies.

## Environment Variables

### Backend

| Variable       | Required | Default               | Description           |
|----------------|----------|-----------------------|-----------------------|
| PORT           | No       | 5000                  | Server port           |
| JWT_SECRET     | Yes      | —                     | JWT signing secret    |
| JWT_EXPIRES_IN | No       | 7d                    | Token expiry          |
| DB_PATH        | No       | ./data/notes.db       | SQLite file path      |
| NODE_ENV       | No       | development           | Environment mode      |
| FRONTEND_URL   | No       | http://localhost:3000 | CORS origin           |

### Frontend

| Variable             | Required | Default                      | Description  |
|----------------------|----------|------------------------------|--------------|
| REACT_APP_API_URL    | No       | http://localhost:5000/api    | Backend URL  |

## Deployment (Render)

### Backend

1. Create a new **Web Service** on Render
2. Set **Root Directory** to `backend`
3. Set **Build Command** to `npm install`
4. Set **Start Command** to `npm start`
5. Add environment variables from the table above
6. Set `NODE_ENV=production`

### Frontend

1. Create a new **Static Site** on Render
2. Set **Root Directory** to `frontend`
3. Set **Build Command** to `npm install && npm run build`
4. Set **Publish Directory** to `build`
5. Set `REACT_APP_API_URL` to your backend service URL

## Scripts

### Backend

```bash
npm run dev      # Start with nodemon (hot reload)
npm start        # Start production server
npm run migrate  # Run migrations manually
```

### Frontend

```bash
npm start        # Start dev server
npm run build    # Production build
```
### Quick Start (Single Command)
## Create start.sh in the project root:
```
#!/bin/bash
echo "Starting Markdown Notes App..."

cd backend && npm install && node -e "require('./src/config/database').runMigrations()" &
cd frontend && npm install &
wait

echo "Starting servers..."
cd backend && npm run dev &
cd frontend && npm start &
wait
```
