# Retail Pricing Application

A full-stack web application for managing retail pricing feeds.

*   **Backend**: Node.js, Express, TypeScript, PostgreSQL, Redis, BullMQ
*   **Frontend**: Angular, TailwindCSS

## Quick Start

### 1. Start Infrastructure (Database & Redis)

Use Docker Compose to spin up the required services:

```bash
docker-compose up -d
```

This will start:
-   **PostgreSQL** on port `5433` (container port 5432)
-   **Redis** on port `6380` (container port 6379)

### 2. Backend Setup

Navigate to the `backend` directory and follow the instructions in [backend/README.md](./backend/README.md) to install dependencies, run migrations, and start the server and worker.

### 3. Frontend Setup

Navigate to the `frontend` directory and follow the instructions in [frontend/README.md](./frontend/README.md) to install dependencies and start the Angular application.

## Project Structure

*   `/backend`: API server and background worker code.
*   `/frontend`: Angular frontend application.
*   `docker-compose.yml`: Local development infrastructure configuration.
