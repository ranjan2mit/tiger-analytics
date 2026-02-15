# Retail Pricing Backend

## Prerequisites

*   Node.js (v18+)
*   Docker & Docker Compose (for PostgreSQL and Redis)

## Setup & Installation

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Configuration**:
    Ensure your `.env` file is configured. Default values for local development with Docker Compose:
    ```env
    DATABASE_URL="postgresql://postgres:test123@localhost:5433/retail_pricing?schema=public"
    REDIS_HOST="localhost"
    REDIS_PORT=6380
    PORT=3000
    ```

3.  **Database Migration**:
    Before starting the server, apply the database migrations:
    ```bash
    npx prisma migrate dev
    ```

## Running the Application

This backend consists of two processes: the API server and the background worker for CSV processing. Both need to be running.

### 1. Start the API Server

```bash
# Development mode (with hot-reload)
npm run dev

# Production build & start
npm run build
npm run start
```

The API will be available at `http://localhost:3000`.

### 2. Start the Worker Process

To process uploaded CSV files, run the worker in a separate terminal:

```bash
npm run worker
```
