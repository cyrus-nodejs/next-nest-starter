# Next + Nest workspace starter

A pnpm/Turborepo monorepo with Next.js, NestJS, PostgreSQL/Prisma and Redis.

## Prerequisites

- Node.js 22.12+
- pnpm 10.28+
- Docker + Docker Compose

## Local setup

```bash
cp .env.example .env
# Replace both JWT secrets with independent random values (32+ characters).
pnpm install
pnpm db:generate
docker compose up -d postgres redis
pnpm db:migrate
pnpm db:seed
pnpm dev
```

Web: http://localhost:3000 · API: http://localhost:4000/api/v1 · Swagger: http://localhost:4000/docs

## Database lifecycle

- `pnpm db:generate` generates Prisma Client.
- `pnpm db:migrate` creates/applies a development migration.
- `pnpm db:deploy` applies committed migrations in production.
- `pnpm db:seed` upserts the configured admin identity (`SEED_ADMIN_EMAIL`).
- `pnpm db:reset` destructively resets the development database and re-seeds it.

The seed intentionally does not create a password. Set a password through a separately secured account-provisioning flow before enabling interactive login.

## Redis rate limiting

All API replicas share a fixed-window counter in Redis. The increment and first-write expiry are one Lua operation, avoiding per-process counters and expiry races. Configure `RATE_LIMIT_MAX` and `RATE_LIMIT_TTL_MS`. Redis is a required runtime dependency: requests fail rather than silently reverting to per-instance limiting when Redis is unavailable. The key includes client IP, HTTP method, route and time bucket; configure trusted proxy handling at your ingress before relying on forwarded client IPs.

## Authentication foundation

`AuthModule` exports `JwtAuthGuard`, `RolesGuard`, `Roles()` and `AuthTokenService`. Access tokens are signed with `JWT_ACCESS_SECRET`; refresh tokens are opaque random values stored only as SHA-256 hashes and rotated/revoked through Prisma. Use `@UseGuards(JwtAuthGuard, RolesGuard)` and `@Roles('ADMIN')` on protected controllers. Implement registration/login, password hashing, refresh-token transport (prefer secure HttpOnly cookies), CSRF protection, account lockout and audit logging in the application-specific auth controller before exposing authentication publicly. Never use the example secrets in production.

## API conventions and filtering

Successful responses are wrapped as `{ success, data, timestamp }`. Errors are normalized by the global exception filter. `PaginationQueryDto` and `FilterQueryDto` provide pagination, search, inclusive `from`/`to` ISO date bounds, status, relation ID and a constrained sort field. Resource handlers must map these fields into Prisma `where` clauses explicitly, whitelist allowed enum values and relation paths per model, and use `safeSort`; never spread query input into Prisma arguments.

## shadcn/ui

The app is configured for the complete shadcn/ui registry. Add any registry component, or the full catalog, using:

```bash
pnpm ui:add button
pnpm --filter @workspace/web exec shadcn add --all
```

A small set of foundational components is included under `apps/web/src/components/ui`. shadcn components are copied into the app and remain locally owned; the complete registry is not vendored into this starter archive.

## Tests and quality

`pnpm test` runs the Nest Jest suite and frontend Vitest suite. `pnpm typecheck`, `pnpm lint` and `pnpm build` are the CI quality gates. API e2e tests need PostgreSQL and Redis available. CI provisions both services and applies migrations before checks.

## Docker deployment

Build from the repository root, not from an individual app directory. `docker compose up --build` starts PostgreSQL, Redis, the API and the web app. The API container applies committed migrations before starting. For production, use managed PostgreSQL/Redis, TLS, secret-manager-provided environment variables, non-root runtime images, image scanning and a dedicated migration job in your deployment platform. The included compose file is a practical baseline, not a hardened production platform manifest.

## Notes

The repository archive does not include a generated pnpm lockfile. Run `pnpm install` in an environment with registry access and commit the generated `pnpm-lock.yaml`; CI intentionally uses `--frozen-lockfile`. Build/test verification must likewise be run after dependency installation.
