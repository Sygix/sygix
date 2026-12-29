# Consignes pour les agents

Sygix choisit les technologies du projet. Demander son accord avant d'en
ajouter ou d'en remplacer une. Rédiger la documentation en français.
Les agents IA ne doivent jamais utiliser de tiret cadratin (U+2014) dans
les textes rédigés, y compris les titres, métadonnées et descriptions de PR.

## Développement

- Utiliser Mise pour Node.js 26.x et Bun 1.x, sans figer les correctifs.
  Conserver `bun.lock` et utiliser les plages `^` pour les mises à jour
  mineures et correctives compatibles.
- Écrire en TypeScript strict, y compris les configurations et les scripts.
  Utiliser uniquement Biome pour le formatage et l'analyse du code.
  Ne pas ajouter ESLint ou Prettier.
- Conserver Next.js App Router avec Turbopack et Payload. Isoler l'export
  statique IPFS des routes et des dépendances serveur de Payload.
- Suivre le [guide du thème](docs/theme.md) : classes Tailwind CSS v4
  uniquement dans les composants, styles globaux dans le seul `theme.css`
  du site. Définir les ombres dans `@theme` avec `--shadow-*` et réutiliser
  leurs classes Tailwind. Utiliser les préfixes de `xs` à `4xl`, sans variantes
  par appareil ni seuils arbitraires. Écrire les tailles en unités relatives
  et les couleurs en OKLCH avec des gammes Tailwind numérotées. Utiliser
  les `rem` pour la typographie. Sur le site public, définir les styles
  communs sur `<html>` dans le layout. Laisser le corps du texte et
  l'introduction hériter de `text-base`, y compris sur grand écran.
  Déclarer les polices avec `next/font/google` sans versionner leurs fichiers.

## Vérifications et confidentialité

- Suivre les [contrôles de développement](docs/development.md#contrôles).
  Indiquer les commandes exécutées, leurs résultats et les contrôles omis.
- Ne pas démarrer de serveur persistant ni publier sans demande explicite.
- Garder `docs/references/` en local. Ne divulguer aucun détail sur
  l'hébergement public, aucun identifiant ni aucun secret.
- Respecter la [licence propriétaire](LICENSE) de Sygix et conserver les
  licences des éléments tiers, notamment [celles des polices](public/licenses/).
