# API notes

The API uses Prisma 7 with the PostgreSQL driver adapter (`@prisma/adapter-pg`). Run `pnpm db:generate` before compiling. Prisma CLI configuration lives in `prisma.config.ts`; the schema intentionally reads `DATABASE_URL` from that config.

## Rate limiting

`RedisThrottlerGuard` is registered globally. It uses a single Lua script to atomically increment a Redis fixed-window counter and set expiry. Every API replica therefore shares the same quota. Redis errors are not swallowed: the API fails closed instead of allowing unlimited traffic during a Redis outage.

## Auth primitives

`AuthTokenService.issue()` issues a short-lived signed access JWT and persists a hashed opaque refresh token. `rotate()` atomically revokes the presented refresh token before issuing its replacement; `revoke()` invalidates a token. Guards/decorators are exported by `AuthModule`. No public login/register controller is provided because credential policy and identity onboarding are application-specific.

## Filtering

Use `buildWhere(dto, config)` with per-resource allow-lists. Only configured search fields, enum values, relation foreign-key fields and date columns are used. Use `safeSort()` with a resource-specific allow-list for `orderBy`.
