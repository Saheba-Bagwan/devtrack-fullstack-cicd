# DevTrack – Developer Task Management Platform

DevTrack is a full-stack task management application demonstrating application development, containerization, and deployment practices.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, JavaScript |
| Backend | Java 21, Spring Boot, Maven |
| Database | PostgreSQL 16 |
| Web Server | Nginx |
| Containers | Docker, Docker Compose |
| Testing | JUnit, Spring Boot Test, MockMvc, H2 |
| CI/CD | GitHub Actions (planned) |
| Security | Trivy (planned) |

## Features

- Create, view, update, and delete tasks.
- Mark tasks as pending or completed.
- Filter tasks by status.
- RESTful backend API.
- Persistent PostgreSQL storage.
- Nginx reverse proxy.
- Docker multi-stage builds.
- Docker Compose orchestration and health checks.
- Non-root backend container user.

## Architecture

Browser → Nginx (8081) → React Frontend

Nginx → Spring Boot REST API (8080) → PostgreSQL (5432)

Only Nginx is exposed to the host. API and database communicate over a private Docker network.

## Project Structure

- `backend/` – Spring Boot application and tests
- `frontend/` – React application and frontend Dockerfile
- `nginx/` – Nginx reverse proxy configuration
- `.github/workflows/` – CI/CD workflows
- `docker-compose.yml` – Multi-container orchestration
- `.env.example` – Environment variable template

## Prerequisites

- Docker Engine
- Docker Compose
- Git

For local development: Java 21, Node.js 22+, npm, and Maven.

## Run with Docker Compose

Clone the repository:

    git clone https://github.com/Saheba-Bagwan/devtrack-fullstack-cicd.git
    cd devtrack-fullstack-cicd

Create a local environment file:

    cp .env.example .env

Edit `.env` and replace the placeholder database password with a secure password.

Build and start:

    docker compose up -d --build

Check services:

    docker compose ps

Open the application at:

**http://localhost:8081**

Stop services without deleting database data:

    docker compose down

Database records are stored in the named volume `devtrack-postgres-data`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | List all tasks |
| GET | `/api/tasks?status=PENDING` | Filter tasks |
| GET | `/api/tasks/{id}` | Retrieve a task |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/{id}` | Update a task |
| DELETE | `/api/tasks/{id}` | Delete a task |
| GET | `/actuator/health` | Application health |

Task statuses: `PENDING` and `COMPLETED`.

## Testing

Backend tests:

    cd backend
    ./mvnw test

Frontend lint and production build:

    cd frontend
    npm ci
    npm run lint
    npm run build

Seven backend integration tests currently pass. Docker deployment and API CRUD operations have also been verified locally.

## Environment and Security

The application uses a local `.env` file for database configuration. Refer to `.env.example` for variable names.

Never commit `.env` or real credentials to version control.

## CI/CD and Security Roadmap

- GitHub Actions automated backend and frontend validation.
- Docker image build automation.
- Trivy container vulnerability scanning.
- Deployment automation and pipeline documentation.

## Author

**Saheba Bagwan**

GitHub: https://github.com/Saheba-Bagwan
