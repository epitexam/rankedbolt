# Déploiement de rankedbolt

Deux cibles sont prévues : **VPS** (serveur Bun autonome, 100 % Bun) et **Vercel** (runtime Bun beta). La configuration applicative est la même ; seuls l'adapter SvelteKit et l'entrée de l'API changent.

## Variables d'environnement

| Variable | Où | Rôle |
|---|---|---|
| `DATABASE_URL` | `apps/api/.env` (VPS) ou env du projet Vercel API | Connexion PostgreSQL |
| `PUBLIC_API_URL` | `apps/web` (build) | URL de base utilisée par le client Eden. `http://localhost:3000` par défaut ; `/api` sur VPS, URL du deploy sur Vercel |
| `DEPLOY_TARGET` | build web | `vercel` pour `adapter-vercel`, sinon `adapter-bun` |
| `PORT` | service web VPS | Port de l'adapter Bun (4173 pour ne pas conflitter avec l'API sur 3000) |
| `DOMAIN` | Caddy | Domaine public du site |

`PUBLIC_API_URL` est une variable **statique** (SvelteKit 3, `src/env.ts`) : elle est figée au build. Il faut donc rebuilder le front quand elle change.

## VPS

Prérequis : Bun 1.4+, Docker, Caddy, un utilisateur système `rankedbolt`, le dépôt clone dans `/srv/rankedbolt`.

```bash
cd /srv/rankedbolt
cp .env.example apps/api/.env
# éditer apps/api/.env : DATABASE_URL=... (port hôte 5433 avec le compose fourni)
bun install
bun run db:up
bun run db:generate
PUBLIC_API_URL=/api bun run --filter @rankedbolt/web build
bun run --filter @rankedbolt/api build
```

`PUBLIC_API_URL=/api` permet au navigateur d'appeler l'API sur la même origine ; Caddy retire le préfixe `/api` avant de proxyer vers Elysia.

Services systemd : copier `deploy/rankedbolt-api.service` et `deploy/rankedbolt-web.service` dans `/etc/systemd/system/`, ajuster le chemin de Bun (`/usr/local/bin/bun` par défaut), puis :

```bash
systemctl daemon-reload
systemctl enable --now rankedbolt-api rankedbolt-web
```

Reverse proxy : copier `deploy/Caddyfile` dans `/etc/caddy/Caddyfile`, définir `DOMAIN=exemple.com` dans l'environnement de Caddy, puis redémarrer Caddy. Vérification :

```bash
curl https://exemple.com/api/health
# {"status":"ok"}
```

Le port 5433 est utilisé dans le `docker-compose.yml` fourni car 5432 était occupé sur la machine de développement ; l'adapter si besoin.

## Vercel

Le runtime Bun est en beta sur Vercel : `bunVersion: "1.4.x"` dans les deux `vercel.json`. L'API est détectée via `src/app.ts` (import d'`elysia` + `export default app`) ; `app.listen()` n'est pas supporté sur Vercel et reste réservé au local/VPS via `src/main.ts`.

1. Créer une base PostgreSQL **managée avec pooler** (Prisma Postgres, Neon, Supabase…). Le Docker Compose local n'est pas disponible sur Vercel.
2. Créer **deux projets Vercel** à partir du même dépôt :
   - API : Root Directory `apps/api`, preset Elysia, `vercel.json` fourni.
   - Web : Root Directory `apps/web`, preset SvelteKit, `vercel.json` fourni (`DEPLOY_TARGET=vercel` → `adapter-vercel` avec `runtime: 'bun1.x'`).
3. Variables d'environnement :
   - projet API : `DATABASE_URL` (URL poolée) ;
   - projet web : `PUBLIC_API_URL` = URL publique du projet API.
   - Option : *Related Projects* pour injecter automatiquement l'URL de l'API dans le front.
4. Déployer l'API puis le web. Le build de l'API lance `prisma generate` (le client généré est gitignoré).

À noter : sur Vercel, les requêtes du front vers l'API sont cross-origin ; le plugin `@elysia/cors` est configuré pour l'autoriser. En VPS, le proxy Caddy rend la requête same-origin (`/api`).

## CI/CD (GitHub Actions)

Le fichier `.github/workflows/ci.yml` contient deux jobs :

- `quality` (push + PR) : `bun ci`, `bun run db:generate`, `bun run check`, `bun run test`, build `adapter-bun`, build `adapter-vercel` ;
- `deploy-vps` (uniquement sur push `main`, `needs: quality`) : `git pull --ff-only`, `bun ci`, `bun run db:generate`, builds, puis `systemctl restart`.

La version de Bun est épinglée par le champ `packageManager` du `package.json` racine et lue par `oven-sh/setup-bun@v2`. Le cache des dépendances porte sur le dossier retourné par `bun pm cache` (le cache de `setup-bun` ne concerne que le binaire).

Secrets à configurer dans le dépôt GitHub pour le job VPS :

| Secret | Rôle |
|---|---|
| `VPS_HOST` | Adresse du serveur |
| `VPS_USER` | Utilisateur SSH (accès en pull au dépôt et sudo sans mot de passe pour `systemctl`) |
| `VPS_SSH_KEY` | Clé privée SSH |
| `VPS_PORT` | Port SSH (optionnel, 22 par défaut) |

Le dépôt est supposé cloné dans `/srv/rankedbolt` sur le VPS, avec `apps/api/.env` déjà présent (il n'est pas versionné).

Vercel est déployé par son intégration Git (deux projets connectés au dépôt). La protection de branche GitHub doit exiger le job `quality` sur `main`.

## Vérifications locales

```bash
bun ci
bun run db:generate
bun run check
bun run test
bun run build                                  # adapter-bun
DEPLOY_TARGET=vercel bun run --filter @rankedbolt/web build   # adapter-vercel
```
