# Sygix v3

Portfolio et journal de Sygix. Trois univers visuels, **Code**, **IA** et
**Web3**, partagent la même URL et les mêmes pages, mais chacun a son texte
d'accueil.

Le site utilise Next.js App Router avec Turbopack, TypeScript strict et
Tailwind CSS v4. Payload CMS s'appuie sur PostgreSQL.

## Construire le site statique

Mise installe Node.js 26.x et Bun 1.x. L'export IPFS se construit sans
base de données. Le téléchargement des polices nécessite un accès réseau.

```sh
mise install
bun install --frozen-lockfile
bun run build:ipfs
```

Le dossier `out/` contient le site public, sans l'administration ni les
routes serveur de Payload.

## Documentation

- [Développement avec Payload, migrations et contrôles](docs/development.md)
- [Thème, polices et mise en page](docs/theme.md)

## Licence

© 2026 Sygix. [Licence propriétaire, tous droits réservés](LICENSE).
Les éléments tiers, dont les [polices](public/licenses/), restent soumis
à leurs licences respectives.
