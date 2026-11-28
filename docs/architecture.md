# Conventions d'architecture — rankedbolt

## Shape générale

- **Monorepo Bun** : `apps/*` (exécutables) et `packages/*` (bibliothèques).
- Les versions de dépendances sont centralisées dans le **catalog** de `package.json` à la racine.
- Un seul `bun.lock`, une seule commande `bun install`.

## Backend (`apps/api`)

- **Monolithe modulaire** : un dossier par bounded context dans `src/modules/`.
- **Clean architecture** à l'intérieur de chaque module (voir `src/modules/README.md`).
- **Composition root** : `src/app.ts` assemble les modules ; `src/main.ts` ne fait que lancer le serveur.
- Le client Eden importe uniquement le **type** `App` exporté par `src/app.ts`.
- Prisma 7 : le schéma ne contient pas d'URL ; la connexion est dans `prisma.config.ts`
  et le client applicatif utilise `PrismaPg`. Les fichiers générés sont dans `src/generated`
  (ignorés par Git) et sont produits par `bun run db:generate`.

## Frontend (`apps/web`)

- SvelteKit avec `@sveltejs/adapter-bun` (production en serveur Bun, port configurable via `PORT`).
- Appel API via `packages/api-client` (`@elysia/eden`), typé depuis `App`.
- En développement, l'API répond sur `:3000` et le front sur `:5173`.

## Ce qui reste à faire plus tard

- Ajouter des modèles Prisma et les use cases métier.
- Remplacer le module `health` par de vrais modules et appliquer le gabarit de couches.
- Mettre en place les tests et l'injection de dépendances entre modules.
