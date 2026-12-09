# CivicLens — quick Docker setup

Copy the CONTENTS of this ZIP into your CURRENT civiclens project folder (the same folder that contains `backend/` and `frontend/`). It only adds new Docker files and does not replace App.jsx or API code.

## 1. Configure secrets

In Git Bash from the project root:

```bash
cp .env.example .env
```

Edit `.env` and replace the example `DB_PASSWORD` and `JWT_SECRET` values with your own long secret strings. Do not commit or share `.env`.

## 2. Validate and build

```bash
docker compose config
docker compose up --build -d
```

## 3. Check status and open app

```bash
docker compose ps
docker compose logs --tail=40 backend
```

Open http://localhost:8080 (not port 5173). The Docker database is separate from your PC's local PostgreSQL, so you'll need to register a test user and create a test issue.

Try http://localhost:8080/api/issues and refresh /login or /issues/1 for routing validation.

## 4. Shut down (keep database)

```bash
docker compose down
```

**Never run `docker compose down -v` unless you want to delete the Docker database volume and its issues/users.**

## Notes

- This local compose setup creates three services: Caddy/frontend, Express/backend, PostgreSQL.
- The frontend Docker build sets `VITE_API_BASE_URL=/api`, which matches the Caddyfile proxy and your existing API service.
- The backend's new `docker-start.js` safely runs Sequelize sync before starting the existing server. Existing data is preserved.
- The production Fly.io setup will need a hosted database and different service networking; this ZIP is for completing local Docker testing first.
