# rankedbolt

Monorepo Bun — monolithe modulaire (clean architecture / DDD) avec Elysia + Prisma 7 côté backend, SvelteKit côté frontend. **Squelette uniquement** : la logique métier arrive plus tard.

## Stack

- **Runtime / package manager** : Bun uniquement
- **Backend** : Elysia, Prisma ORM 7 (`@prisma/adapter-pg`), Prismabox
- **Frontend** : SvelteKit + `@sveltejs/adapter-bun`
- **Typage end-to-end** : Eden Treaty (`@elysia/eden`)
- **Base locale** : PostgreSQL 16 via Docker Compose

## Démarrage

```bash
cp .env.example apps/api/.env
bun install
bun run db:up
bun run db:generate
bun run dev
```

- API : http://localhost:3000/health
- Web : http://localhost:5173

PostgreSQL est exposé sur le port hôte **5433** (`5432` étant déjà occupé sur cette machine) ; l'URL est dans `.env.example`.

## Scripts utiles

| Commande | Effet |
|---|---|
| `bun run dev` | API (watch) + front (Vite sous Bun) |
| `bun run build` | Build de l'API et du front |
| `bun run check` | Typecheck de tous les workspaces |
| `bun run test` | `bun test` |
| `bun run db:up` / `db:down` | Démarrer / arrêter PostgreSQL |
| `bun run db:generate` | Générer Prisma Client + Prismabox (schéma sans modèle autorisé en v7.10) |
| `bun run db:migrate` | `prisma migrate dev` |
| `bun run db:seed` | Seed (stub pour l'instant) |
| `bun run db:studio` | Prisma Studio |

## Structure

```
apps/api/          backend Elysia + Prisma (src/modules/health est le seul module)
apps/web/          SvelteKit + adapter-bun
packages/api-client/  client Eden typé depuis le type App de l'API
docs/architecture.md  conventions à suivre quand le métier arrivera
docs/deployment.md    déploiement VPS et Vercel
deploy/               Caddyfile et units systemd pour le VPS
.github/workflows/    CI GitHub Actions + déploiement VPS
```

Le `.env` vit dans `apps/api` : Bun le charge depuis le répertoire courant du workspace.
