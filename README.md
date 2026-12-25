# DevTrack – Developer Task Management Platform

![DevTrack CI](https://github.com/Saheba-Bagwan/devtrack-fullstack-cicd/actions/workflows/ci.yml/badge.svg)

**DevTrack** is a full-stack task management application built to demonstrate modern application development and DevOps practices. It combines a React frontend, Spring Boot REST API and PostgreSQL database with Docker containerization, Docker Compose orchestration, GitHub Actions CI/CD automation, Trivy security scanning and GitHub Container Registry (GHCR) image publishing.

## Project Overview

DevTrack allows users to manage development tasks through a web-based dashboard. The application is containerized and uses an automated CI pipeline to validate application code, build Docker images, scan images for vulnerabilities and publish verified images to GHCR.

## Application Dashboard

The DevTrack dashboard provides an overview of tasks, completion progress, and pending work.

![DevTrack Application Dashboard](screenshots/devtrack-dashboard.png)

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, JavaScript |
| Backend | Java 21, Spring Boot, Maven |
| Database | PostgreSQL 16 |
| Web Server | Nginx |
| Containerization | Docker, Docker Compose |
| CI/CD | GitHub Actions |
| Security Scanning | Trivy |
| Container Registry | GitHub Container Registry (GHCR) |
| Backend Testing | JUnit, Spring Boot Test, MockMvc, H2 |
| Version Control | Git, GitHub |

## Application Features

- Create, view, update and delete tasks.
- Mark tasks as pending or completed.
- Filter tasks by task status.
- RESTful API integration.
- Persistent PostgreSQL database storage.
- React-based task management dashboard.
- Nginx reverse proxy for frontend and backend communication.
- Docker multi-stage builds.
- Docker Compose multi-container orchestration.
- Container health checks.
- Non-root backend container execution.

## System Architecture

```text
                 USER / BROWSER
                       |
                       |
                localhost:8081
                       |
                       v
                +-------------+
                |    NGINX    |
                | Reverse Proxy|
                +-------------+
                       |
              +--------+--------+
              |                 |
              v                 v
        React Frontend     Spring Boot API
           (Static)            (8080)
                                  |
                                  |
                                  v
                            PostgreSQL
                              (5432)

                 Docker Network
```

Only Nginx is exposed to the host. The backend API and PostgreSQL database communicate through a private Docker network.

## CI/CD Pipeline

GitHub Actions automates the validation, containerization, security scanning and image publishing process.

### Pipeline Workflow

1. **Source Checkout:** GitHub Actions checks out the repository.
2. **Backend Testing:** Sets up Java 21 and executes Maven tests.
3. **Frontend Validation:** Installs dependencies, runs ESLint and builds the React application.
4. **Docker Image Build:** Builds backend and frontend Docker images on GitHub-hosted runners.
5. **Security Scanning:** Trivy scans both Docker images for HIGH and CRITICAL vulnerabilities.
6. **Image Publishing:** Successfully validated images are published to GitHub Container Registry when changes are pushed to the `main` branch.

### CI/CD Workflow File

`.github/workflows/ci.yml`

### Security Scanning

Trivy is integrated into the Docker build pipeline to identify vulnerabilities in operating system packages and application dependencies.

The pipeline is configured to fail when HIGH or CRITICAL vulnerabilities with available fixes are detected.

## Published Docker Images

DevTrack images are publicly available through GitHub Container Registry.

| Component | Docker Image |
|---|---|
| Backend | `ghcr.io/saheba-bagwan/devtrack-backend:latest` |
| Frontend | `ghcr.io/saheba-bagwan/devtrack-frontend:latest` |

Package links:

- [DevTrack Backend Image](https://github.com/users/Saheba-Bagwan/packages/container/devtrack-backend)
- [DevTrack Frontend Image](https://github.com/users/Saheba-Bagwan/packages/container/devtrack-frontend)

Images are published with both `latest` and commit SHA tags.

## Project Structure

```text
devtrack-fullstack-cicd/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── backend/
│   ├── src/
│   ├── Dockerfile
│   ├── .dockerignore
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   ├── nginx/
│   ├── package.json
│   └── vite.config.js
│
├── nginx/
│   └── default.conf
│
├── docker-compose.yml
├── .env.example
├── .gitignore
└── README.md
```

## Run the Application

### Prerequisites

- Docker Engine
- Docker Compose
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Saheba-Bagwan/devtrack-fullstack-cicd.git

cd devtrack-fullstack-cicd
```

### 2. Configure Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and replace the placeholder database password with a secure local password.

### 3. Pull Published Images

```bash
docker compose pull
```

### 4. Start the Application

```bash
docker compose up -d
```

### 5. Verify Containers

```bash
docker compose ps
```

### 6. Access the Application

Open the application in your browser:

**http://localhost:8081**

Backend health endpoint:

`http://localhost:8081/actuator/health`

### 7. Stop the Application

```bash
docker compose down
```

The PostgreSQL data is stored in the named Docker volume `devtrack-postgres-data`. Running `docker compose down` does not remove this volume.

## API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks?status=PENDING` | Filter tasks |
| GET | `/api/tasks/{id}` | Retrieve a task by ID |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/{id}` | Update a task |
| DELETE | `/api/tasks/{id}` | Delete a task |
| GET | `/actuator/health` | Check application health |

Supported task statuses:

- `PENDING`
- `COMPLETED`

## Testing

### Backend Tests

```bash
cd backend

./mvnw -B test
```

The backend currently includes seven passing integration tests covering task creation, retrieval, updating, deletion, validation and error handling.

### Frontend Validation

```bash
cd frontend

npm ci

npm run lint

npm run build
```

### Deployment Verification

The application has also been tested using its published GHCR images.

Verified operations include:

- Frontend HTTP response.
- Backend health check.
- PostgreSQL connectivity.
- Create, retrieve, update and delete task operations.
- Successful deployment using Docker Compose.

## Environment and Security

- Database credentials are supplied through environment variables.
- `.env` is excluded from Git version control.
- `.env.example` provides the required configuration template.
- Backend container runs as a non-root user.
- Docker services communicate over a private network.
- Trivy scans container images during CI.

Never commit real credentials or secrets to the repository.

## Future Improvements

- Automated deployment to a remote hosting environment.
- Frontend unit and component testing.
- Application monitoring and centralized logging.
- HTTPS configuration and production deployment hardening.

## Author

**Saheba Bagwan**

- GitHub: [Saheba-Bagwan](https://github.com/Saheba-Bagwan)
- Project Repository: [DevTrack – Full-Stack CI/CD](https://github.com/Saheba-Bagwan/devtrack-fullstack-cicd)
