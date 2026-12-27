# Sygix v3

Portfolio et journal de [Sygix](https://sygix.fr). Trois univers visuels
partagent le même contenu : **Code**, **IA** et **Web3**.

Le projet utilise Next.js avec Turbopack, TypeScript, Tailwind CSS v4 et
Payload CMS sur PostgreSQL. L'accueil actuel sert à comparer les thèmes
et leurs mesures sur différents écrans.

## Démarrage

Avec Bun et Node.js, on peut construire le site public sans base de données :

```sh
bun install --frozen-lockfile
bun run build:ipfs
```

Le dossier `out/` contient le site statique. Pour lancer le site avec
l'administration Payload, suivre le [guide de développement](docs/development.md).

## Documentation

- [Développement, migrations et IPFS](docs/development.md)
- [Thème Tailwind, polices et tailles](docs/theme.md)

## Licence

© 2026 Sygix. [Tous droits réservés](LICENSE).
Les [polices](public/licenses/) conservent leurs licences respectives.
