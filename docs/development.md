# Sygix v3

Next.js App Router sert le site public (`src/app/(site)`) et Payload
(`src/app/(payload)`). Tailwind CSS v4 s'applique uniquement au site.

## Développement local

Utiliser Bun 1.5 pour les dépendances et les scripts, ainsi que Node.js
24.22.3+ (branche 24) ou 26.13.1+ pour Next.js et Payload.

1. Installer les dépendances avec `bun install --frozen-lockfile`.
2. Créer une base PostgreSQL vide. Copier `.env.example` vers `.env`, renseigner
   `POSTGRES_URL` et générer un `PAYLOAD_SECRET` avec `openssl rand -hex 32`.
3. Exécuter `bun run migrate` puis `bun run dev`.
4. Ouvrir [le site](http://localhost:3000).

`bun run check` vérifie le code avec Biome, `bun run format` le formate et
`bun run typecheck` vérifie les types des routes et du projet.

Après une modification des collections, exécuter `bun run generate`, puis
`bun run payload migrate:create nom_de_la_modification`. Relire la migration,
l'appliquer avec `bun run migrate` et versionner les fichiers générés.
La synchronisation automatique du schéma est désactivée.

## Export IPFS

`bun run build:ipfs` construit le site public dans un dossier de travail
`.ipfs/` et produit `out/`. Publier uniquement `out/`. La page actuelle ne
dépend ni de la base ni des secrets. Le contenu éditorial futur devra être
disponible à la compilation.

Par défaut, servir le site à la racine d'un domaine ou sur une passerelle
par sous-domaine. Pour un préfixe stable, utiliser par exemple
`IPFS_BASE_PATH=/ipns/example.org bun run build:ipfs`. Les chemins absolus de
Next.js ne permettent pas de déplacer cet export sous un préfixe `/ipfs/<CID>/`
arbitraire après compilation.
