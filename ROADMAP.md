# Project Roadmap

## Phase 1: Foundation (Current)
**Goal:** Working end-to-end CRUD with all required features

### Deliverables
- [x] NestJS backend with Prisma ORM and PostgreSQL
- [x] Full CRUD API for requests (create, read, update, soft delete)
- [x] React + Vite + TypeScript frontend
- [x] MUI v6 component library with brand colors
- [x] Tailwind CSS integration
- [x] React Router v6 navigation
- [x] Request list page with pagination (10 per page)
- [x] Create request form with validation
- [x] Edit request form with pre-filled data
- [x] Soft delete with confirmation dialog
- [x] Thai/English i18n (react-i18next)
- [x] Dark/light mode toggle
- [x] Docker Compose setup
- [x] Swagger API documentation

### Request Types Supported
- บริการ Find Fulltext 4U
- บริการตรวจการคัดลอกผลงาน (iThenticate)
- บริการนำส่งหนังสือ (Book Delivery)

---

## Phase 2: Enhanced UX & Robustness
**Goal:** Better user experience and more reliable system

### Deliverables
- [ ] Global error boundary in React
- [ ] Loading skeleton screens (replace spinners)
- [ ] Form autosave to `localStorage` (prevent data loss on refresh)
- [ ] Search / filter by title, type, or requester name
- [ ] Date range filter on the list page
- [ ] Sort by column (id, title, type, created_at)
- [ ] Optimistic updates via react-query mutations
- [ ] Backend input sanitization (strip HTML/XSS)
- [ ] Rate limiting on POST/PUT/DELETE endpoints
- [ ] Request validation pipe improvements (whitelist, forbidNonWhitelisted)
- [ ] Health check endpoint (`GET /api/health`)

---

## Phase 3: Authentication & Authorization
**Goal:** Secure the system with role-based access control

### Deliverables
- [ ] JWT-based authentication (NestJS Passport + JWT strategy)
- [ ] Login page (username/password)
- [ ] Role-based access: `admin` (full CRUD) vs `viewer` (read-only)
- [ ] Protected routes in React Router (require auth)
- [ ] Token refresh mechanism
- [ ] Logout functionality
- [ ] User management module (admin creates/manages users)
- [ ] Audit log — record who created/updated/deleted each request
- [ ] Show `created_by` and `updated_by` on request detail

---

## Phase 4: Notifications & Integrations
**Goal:** Keep stakeholders informed automatically

### Deliverables
- [ ] Email notifications on new request creation (Nodemailer / SendGrid)
- [ ] Email notifications on status changes
- [ ] Request status field (`pending`, `in_progress`, `completed`, `rejected`)
- [ ] Status update workflow (admin updates status)
- [ ] LINE Notify integration for real-time alerts
- [ ] Export to CSV / Excel (list page export button)
- [ ] Print-friendly request detail view
- [ ] Webhook support for external integrations

---

## Phase 5: Production Readiness
**Goal:** Deploy to production environment

### Deliverables
- [ ] Production Docker images (multi-stage, minimal footprint)
- [ ] Kubernetes manifests (Deployment, Service, Ingress, ConfigMap, Secret)
- [ ] Nginx reverse proxy configuration
- [ ] SSL/TLS certificate management (Let's Encrypt)
- [ ] CI/CD pipeline (GitHub Actions)
  - Lint → Test → Build → Push Docker image → Deploy
- [ ] Automated database migrations in CI/CD
- [ ] Unit tests (NestJS services with Jest)
- [ ] Integration tests (API endpoints)
- [ ] Frontend component tests (Vitest + Testing Library)
- [ ] E2E tests (Playwright)
- [ ] Monitoring (Prometheus + Grafana or Datadog)
- [ ] Centralized logging (ELK Stack or similar)
- [ ] Database backups (automated daily snapshots)
- [ ] Performance optimization (query indexes, connection pooling)
- [ ] Accessibility audit (WCAG 2.1 AA compliance)
