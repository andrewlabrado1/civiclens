# CivicLens

A full-stack community issue reporting application built to help residents report, track, and manage local issues.

**Live Website:** https://civiclens-web-alabrado.fly.dev

## Features

- User registration and login
- JWT authentication and protected routes
- Create, view, update, and delete community issues
- Ownership-based authorization
- Filter issues by category and status
- Vote on reported issues
- Responsive React frontend

## Technologies

**Frontend:** React, Vite, JavaScript, CSS

**Backend:** Node.js, Express

**Database:** PostgreSQL, Sequelize

**Authentication:** bcrypt, JSON Web Tokens

**Deployment:** Docker, Caddy, Fly.io

**CI/CD:** GitHub Actions

## How It Works

React provides the user interface and communicates with the Express API.

Express handles authentication, issue management, validation, and database requests.

Sequelize connects the backend to PostgreSQL, where user accounts, community issues, and voting data are stored.

Passwords are hashed using bcrypt. JWT authentication protects routes that require users to log in.

## Running Locally

1. Clone the repository.
2. Create a `.env` file using `.env.example`.
3. Configure the required environment variables.
4. Run `docker compose up --build -d`.
5. Open http://localhost:8080.

See `README-DOCKER.md` for additional setup instructions.

## CI/CD

GitHub Actions automatically runs backend authentication tests, frontend linting, and production builds.

A manually triggered deployment workflow deploys the backend and frontend to Fly.io after successful checks.

## Project Purpose

CivicLens was built as a full-stack software engineering bootcamp project to demonstrate API development, database integration, user authentication, frontend development, containerization, and cloud deployment.