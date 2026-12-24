# Build from repository root: docker build -f apps/api/Dockerfile .
FROM node:22-alpine AS base
RUN corepack enable && corepack prepare pnpm@10.28.2 --activate
WORKDIR /repo
COPY pnpm-workspace.yaml package.json ./
COPY packages ./packages
COPY apps/api/package.json ./apps/api/package.json
RUN pnpm install --no-frozen-lockfile --filter @workspace/api...
COPY apps/api ./apps/api
RUN pnpm --filter @workspace/api prisma:generate && pnpm --filter @workspace/api build

FROM node:22-alpine AS runner
ENV NODE_ENV=production
RUN corepack enable && corepack prepare pnpm@10.28.2 --activate
WORKDIR /repo
COPY --from=base /repo ./
EXPOSE 4000
CMD ["sh", "-c", "pnpm --filter @workspace/api prisma:deploy && pnpm --filter @workspace/api start"]
