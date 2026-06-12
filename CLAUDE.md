# CLAUDE.md — Project Overview for Claude Code Sessions

## Project Name
Request Management System POC — Thai University Library Service Platform

## Purpose
A fullstack web application for managing library service requests. Staff and users can create, view, edit, and soft-delete requests for three specific library services.

## Quick Start

```bash
# Start all services
docker-compose up --build

# Frontend: http://localhost:3000
# Backend API: http://localhost:3001
# Swagger Docs: http://localhost:3001/api/docs
```

## Repository Structure

```
POC/
├── REQUIREMENTS.md          # Original requirements
├── CONVENTIONS.md           # Coding conventions
├── ARCHITECTURE.md          # System design & ER diagram
├── ROADMAP.md               # Phased delivery plan
├── CLAUDE.md                # This file
├── .env.example             # Environment variable template
├── docker-compose.yml       # Multi-service Docker setup
├── backend/                 # NestJS + Prisma
│   ├── src/
│   │   ├── main.ts
│   │   ├── app.module.ts
│   │   ├── prisma/
│   │   └── modules/requests/
│   ├── prisma/schema.prisma
│   └── Dockerfile
└── frontend/                # React + Vite + TypeScript
    ├── src/
    │   ├── main.tsx
    │   ├── App.tsx
    │   ├── theme/
    │   ├── i18n/
    │   ├── types/
    │   ├── services/
    │   ├── layouts/
    │   ├── pages/
    │   └── components/
    └── Dockerfile
```

## Key Technical Decisions

### Soft Delete
- Never hard-delete requests — set `deleted_at = NOW()` instead
- All queries MUST include `where: { deleted_at: null }` (backend enforced)
- Frontend never sees deleted records

### Pagination
- Default: 10 records per page
- Backend returns: `{ data: Request[], total: number, page: number, totalPages: number }`

### Form Validation
- Frontend: `react-hook-form` + `zod` (client-side)
- Backend: `class-validator` on DTOs + `ValidationPipe` globally

### i18n
- Default language: Thai (`th`)
- Fallback: English (`en`)
- All UI strings go through `t()` — no hardcoded Thai/English text in components

### Brand Colors (DO NOT change these)
| Name         | Hex       |
|--------------|-----------|
| Primary Dark | `#003C71` |
| Primary Blue | `#009CDE` |
| Brand Blue   | `#315DAE` |
| Teal         | `#0085AD` |
| Sky          | `#59CBE8` |
| Lavender     | `#B6B8DC` |
| Neutral      | `#FFFFFF` |

## Request Types (exact strings — DO NOT change)
1. `บริการ Find Fulltext 4U`
2. `บริการตรวจการคัดลอกผลงาน (iThenticate)`
3. `บริการนำส่งหนังสือ (Book Delivery)`

## Common Development Tasks

### Add a new field to requests
1. Update `backend/prisma/schema.prisma`
2. Run `cd backend && npx prisma migrate dev --name add_field_name`
3. Run `npx prisma generate`
4. Update `create-request.dto.ts` and `update-request.dto.ts`
5. Update `frontend/src/types/request.types.ts`
6. Update the form in `RequestCreatePage.tsx` and `RequestEditPage.tsx`
7. Add translation keys to `en.json` and `th.json`

### Run backend only (without Docker)
```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev
npm run start:dev
```

### Run frontend only (without Docker)
```bash
cd frontend
npm install
npm run dev
```

### Reset the database
```bash
cd backend
npx prisma migrate reset
```

## Environment Setup

Copy `.env.example` to `.env` and update values if needed:
```bash
cp .env.example .env
```

Default values work out of the box with Docker Compose.

## API Reference Summary

| Method | Endpoint              | Description          |
|--------|-----------------------|----------------------|
| GET    | /api/requests         | List (paginated)     |
| POST   | /api/requests         | Create               |
| GET    | /api/requests/:id     | Get by ID            |
| PUT    | /api/requests/:id     | Update               |
| DELETE | /api/requests/:id     | Soft delete          |

Full docs: http://localhost:3001/api/docs (Swagger UI)
