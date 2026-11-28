FROM oven/bun:1.4.5-alpine AS base
WORKDIR /app

FROM base AS deps
COPY package.json bun.lock bunfig.toml tsconfig.base.json ./
COPY apps/api/package.json apps/api/
COPY apps/web/package.json apps/web/
COPY packages/api-contract/package.json packages/api-contract/
COPY packages/api-client/package.json packages/api-client/
RUN bun ci

FROM deps AS build
ARG PUBLIC_API_URL=http://localhost:3000
ENV PUBLIC_API_URL=$PUBLIC_API_URL
COPY . .
RUN bun run db:generate \
 && bun run --filter @rankedbolt/api build \
 && DEPLOY_TARGET=docker bun run --filter @rankedbolt/web build

FROM deps AS migrate
COPY apps/api/prisma ./apps/api/prisma
COPY apps/api/prisma.config.ts ./apps/api/prisma.config.ts
WORKDIR /app/apps/api
CMD ["bunx", "prisma", "migrate", "deploy"]

FROM oven/bun:1.4.5-alpine AS api
WORKDIR /app
COPY --from=build /app/apps/api/dist/main.js ./main.js
EXPOSE 3000
ENV PORT=3000
CMD ["bun", "main.js"]

FROM oven/bun:1.4.5-alpine AS web
WORKDIR /app
COPY --from=build /app/apps/web/build ./build
EXPOSE 4173
ENV PORT=4173
CMD ["bun", "build/index.js"]
