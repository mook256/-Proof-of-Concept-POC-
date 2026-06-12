# Coding Conventions

## File & Directory Naming

- **Files**: `kebab-case` (e.g., `requests.service.ts`, `request-list-page.tsx`)
- **Directories**: `kebab-case` (e.g., `src/modules/requests/`, `src/pages/`)
- **React Components**: PascalCase filename matching the exported component (e.g., `RequestListPage.tsx`)
- **DTOs**: kebab-case with `.dto.ts` suffix (e.g., `create-request.dto.ts`)
- **Types/Interfaces**: kebab-case with `.types.ts` suffix (e.g., `request.types.ts`)

## TypeScript

- **Strict mode** is enabled (`"strict": true` in tsconfig.json)
- No implicit `any` — always declare types explicitly
- Use `interface` for object shapes, `type` for unions/aliases
- Prefer `const` over `let`; avoid `var`
- Use `readonly` where appropriate
- Return types must always be declared for exported functions
- Use optional chaining (`?.`) and nullish coalescing (`??`) over manual checks

## React Components

- **Functional components only** — no class components
- PascalCase component names (e.g., `RequestListPage`, `DeleteConfirmDialog`)
- One component per file
- Use named exports (not default exports) for reusable components; default exports allowed for pages
- Props interfaces named `<ComponentName>Props`
- Use hooks at the top level of components
- Avoid inline styles; prefer Tailwind CSS classes or MUI `sx` prop

## NestJS Backend

- One module per feature under `src/modules/<feature>/`
- Service classes contain all business logic; controllers are thin
- DTOs live in `src/modules/<feature>/dto/`
- Use `class-validator` decorators on all DTOs
- Use `@ApiProperty()` on all DTO fields for Swagger docs
- Use `PrismaService` from the shared `PrismaModule`
- Never expose `deleted_at` rows to clients — always filter `where: { deleted_at: null }`

## Prisma ORM

- Schema file at `prisma/schema.prisma`
- Snake_case for database column names
- Always include `createdAt` and `deletedAt` on models that support soft delete
- Run `prisma migrate dev` for development migrations
- Run `prisma generate` after schema changes

## API Design

- RESTful resource naming: `/api/<resource>` (plural nouns)
- HTTP methods: GET (read), POST (create), PUT (update), DELETE (soft delete)
- Paginated list endpoints accept `?page=1&limit=10` query params
- Responses follow shape: `{ data, total, page, totalPages }` for lists
- Error responses follow NestJS default: `{ statusCode, message, error }`

## Styling

- **MUI v6** for component library
- **Tailwind CSS** for utility classes
- Use only brand palette colors (defined in `src/theme/index.ts`)
- Dark/light mode via MUI `ThemeProvider` — no manual CSS variables needed
- Responsive breakpoints from MUI (`xs`, `sm`, `md`, `lg`, `xl`)

## i18n

- All user-visible strings must use `react-i18next` `t()` function — no hardcoded strings
- Translation keys in `camelCase` (e.g., `pageTitle`, `submitButton`)
- Locale files at `src/i18n/locales/en.json` and `src/i18n/locales/th.json`
- Default language: Thai (`th`); fallback: English (`en`)

## Git & Commits

Follow **Conventional Commits** specification:

```
<type>(<scope>): <description>

[optional body]
[optional footer]
```

**Types:**
- `feat` — new feature
- `fix` — bug fix
- `refactor` — code change that neither fixes a bug nor adds a feature
- `docs` — documentation only
- `style` — formatting, missing semicolons, etc.
- `test` — adding or updating tests
- `chore` — build process, dependency updates, etc.

**Examples:**
```
feat(requests): add soft delete endpoint
fix(frontend): correct pagination offset calculation
docs: update ARCHITECTURE with ER diagram
```

## Environment Variables

- Never commit `.env` files — always commit `.env.example`
- All env vars prefixed by service (`POSTGRES_`, `DATABASE_`, `VITE_`)
- Frontend env vars must be prefixed with `VITE_` to be accessible in the browser

## Docker

- Each service has its own `Dockerfile`
- Multi-stage builds for production images
- Use `.dockerignore` to exclude `node_modules` and build artifacts
- `docker-compose.yml` at project root manages all services

## Code Quality

- No `console.log` in production code — use NestJS `Logger` on backend
- Remove all `TODO` comments before merging to main
- Keep functions small (< 30 lines ideally)
- Prefer early returns over deeply nested conditionals
