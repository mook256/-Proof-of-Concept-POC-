# System Architecture

## System Overview

The Request Management System is a fullstack web application designed for a Thai university library service platform. It enables library staff and users to create, view, edit, and soft-delete service requests for three library services.

```
┌─────────────────────────────────────────────────────────┐
│                        Browser                          │
│          React 18 + Vite + TypeScript + MUI v6          │
│                   (port 3000)                           │
└───────────────────────┬─────────────────────────────────┘
                        │ HTTP /api/*
                        ▼
┌─────────────────────────────────────────────────────────┐
│                   NestJS Backend                        │
│           TypeScript + Prisma ORM                       │
│                   (port 3001)                           │
└───────────────────────┬─────────────────────────────────┘
                        │ TCP 5432
                        ▼
┌─────────────────────────────────────────────────────────┐
│                   PostgreSQL 15                         │
│                   (port 5432)                           │
└─────────────────────────────────────────────────────────┘
```

## Component Architecture

### Frontend

```
src/
├── main.tsx                    # App entry point (providers)
├── App.tsx                     # Router config
├── theme/
│   └── index.ts                # MUI light/dark themes with brand colors
├── i18n/
│   ├── index.ts                # i18next config
│   └── locales/
│       ├── en.json             # English translations
│       └── th.json             # Thai translations
├── types/
│   └── request.types.ts        # TypeScript interfaces
├── services/
│   ├── api.ts                  # Axios instance
│   └── requests.service.ts     # API call functions
├── layouts/
│   └── MainLayout.tsx          # App bar with language/theme toggles
├── pages/
│   ├── RequestListPage.tsx     # Table + pagination
│   ├── RequestCreatePage.tsx   # Create form
│   └── RequestEditPage.tsx     # Edit form + delete
└── components/
    └── DeleteConfirmDialog.tsx  # Reusable confirmation dialog
```

**State Management:**
- Server state: `@tanstack/react-query` (caching, loading states, mutations)
- Form state: `react-hook-form` + `zod` validation
- UI state: React `useState` (dialogs, theme toggle, language toggle)

### Backend

```
src/
├── main.ts                     # Bootstrap (CORS, Swagger, global pipes)
├── app.module.ts               # Root module
├── prisma/
│   ├── prisma.module.ts        # Shared Prisma module (global)
│   └── prisma.service.ts       # PrismaClient wrapper
└── modules/
    └── requests/
        ├── requests.module.ts
        ├── requests.controller.ts  # HTTP routes + Swagger decorators
        ├── requests.service.ts     # Business logic
        └── dto/
            ├── create-request.dto.ts
            ├── update-request.dto.ts
            └── query-request.dto.ts
```

## API Architecture

### Endpoints

| Method | Path                    | Description              | Response Shape                              |
|--------|-------------------------|--------------------------|---------------------------------------------|
| GET    | `/api/requests`         | List (paginated)         | `{ data, total, page, totalPages }`         |
| POST   | `/api/requests`         | Create request           | Created request object                      |
| GET    | `/api/requests/:id`     | Get single request       | Request object                              |
| PUT    | `/api/requests/:id`     | Update request           | Updated request object                      |
| DELETE | `/api/requests/:id`     | Soft delete (sets `deleted_at`) | Updated request object              |

### Query Parameters

`GET /api/requests?page=1&limit=10`
- `page` (default: 1) — 1-based page number
- `limit` (default: 10) — records per page

### Swagger Documentation

Available at `http://localhost:3001/api/docs`

## Database Schema

### ER Diagram

```mermaid
erDiagram
    REQUESTS {
        int id PK "SERIAL PRIMARY KEY"
        varchar title "NOT NULL"
        varchar type "NOT NULL"
        varchar requester_name "NOT NULL"
        varchar requester_email "NOT NULL"
        text description "NOT NULL"
        timestamp created_at "DEFAULT NOW()"
        timestamp deleted_at "NULL — soft delete"
    }
```

### Table: `requests`

| Column           | Type          | Constraints              | Notes                         |
|------------------|---------------|--------------------------|-------------------------------|
| id               | SERIAL        | PRIMARY KEY              | Auto-increment                |
| title            | VARCHAR(255)  | NOT NULL                 | Request title                 |
| type             | VARCHAR(100)  | NOT NULL                 | One of 3 service types        |
| requester_name   | VARCHAR(255)  | NOT NULL                 | Full name of requester        |
| requester_email  | VARCHAR(255)  | NOT NULL                 | Email of requester            |
| description      | TEXT          | NOT NULL                 | Detailed description          |
| created_at       | TIMESTAMP     | DEFAULT NOW()            | Creation timestamp            |
| deleted_at       | TIMESTAMP     | NULL                     | NULL = active, set = deleted  |

### Soft Delete Strategy

- Active records: `deleted_at IS NULL`
- Deleted records: `deleted_at = <timestamp>`
- All queries filter `WHERE deleted_at IS NULL`
- Hard deletes never occur

## User Flows

### List Requests
```
User → / → MainLayout → RequestListPage
  → react-query fetches GET /api/requests?page=1&limit=10
  → MUI Table renders rows
  → User clicks Edit → navigates to /requests/:id/edit
  → User clicks Add → navigates to /requests/new
  → User changes page → re-fetches with new page param
```

### Create Request
```
User → /requests/new → RequestCreatePage
  → Fills form (title, type, requester_name, requester_email, description)
  → Zod validates on submit
  → POST /api/requests
  → On success → snackbar + redirect to /
  → On error → snackbar with error message
```

### Edit Request
```
User → /requests/:id/edit → RequestEditPage
  → react-query fetches GET /api/requests/:id
  → Form pre-filled with existing data
  → User edits and submits
  → PUT /api/requests/:id
  → On success → snackbar + redirect to /
```

### Delete Request
```
User → /requests/:id/edit → clicks "ลบ" button
  → DeleteConfirmDialog opens
  → User confirms → DELETE /api/requests/:id
  → On success → snackbar + redirect to /
  → User cancels → dialog closes, stays on edit page
```

## Deployment Architecture

```
Docker Compose (development)
├── postgres      (postgres:15-alpine, port 5432)
├── backend       (node:20-alpine, port 3001)
│   └── depends_on: postgres
└── frontend      (node:20-alpine, port 3000)
    └── depends_on: backend
```

### Production Considerations (future)
- Replace Docker Compose with Kubernetes or a managed container service
- Use managed PostgreSQL (e.g., AWS RDS, Azure Database for PostgreSQL)
- Add Nginx reverse proxy in front of frontend for static file serving
- Store DATABASE_URL in a secrets manager (not .env files)

## Environment Variables

| Variable          | Service    | Description                                | Example                                                    |
|-------------------|------------|--------------------------------------------|------------------------------------------------------------|
| POSTGRES_DB       | postgres   | Database name                              | `poc_db`                                                   |
| POSTGRES_USER     | postgres   | Database user                              | `postgres`                                                 |
| POSTGRES_PASSWORD | postgres   | Database password                          | `postgres`                                                 |
| DATABASE_URL      | backend    | Prisma connection string                   | `postgresql://postgres:postgres@localhost:5432/poc_db`     |
| PORT              | backend    | NestJS listen port (optional, default 3001)| `3001`                                                     |
| VITE_API_BASE_URL | frontend   | (optional) override API proxy target       | `http://localhost:3001`                                    |
