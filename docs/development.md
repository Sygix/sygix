# Développement

Next.js App Router avec Turbopack réunit le site public (`src/app/(site)`)
et Payload (`src/app/(payload)`). Seul le site charge le [thème Tailwind](theme.md).

## Environnement

Avec Mise activé dans le terminal, exécuter `mise install` à la racine du
dépôt, puis `bun install --frozen-lockfile`. Mise suit Node.js 26.x et
Bun 1.x sans figer les versions correctives.

Pour les dépendances, utiliser des plages `^` qui autorisent les versions
mineures et correctives compatibles. Après une modification de `package.json`,
exécuter `bun install`, relire les changements et versionner `bun.lock`.

## Site avec Payload

1. Créer une base PostgreSQL locale vide.
2. Copier `.env.example` vers `.env` et renseigner les valeurs locales.
   Garder `.env` hors du dépôt.
3. Appliquer les migrations avec `bun run migrate`.
4. Pour une session de développement, `bun run dev` démarre le
   [site local](http://localhost:3000). Les agents ne doivent lancer ce
   serveur que sur demande explicite.

Après une modification des collections, exécuter `bun run generate`, puis
`bun run payload migrate:create nom_de_la_modification`. Relire la migration,
l'appliquer avec `bun run migrate` et versionner les fichiers générés.
La synchronisation automatique du schéma est désactivée.

## Export IPFS

`bun run build:ipfs` prépare une copie du site dans `.ipfs/` et écrit
l'export dans `out/`. Next.js compile toutes les routes de `src/app/` : la copie
exclut celles de Payload, qui ont besoin d'un serveur.
Le contenu doit être disponible à la compilation. L'export ne doit dépendre
ni d'un serveur Payload ni d'un accès direct à PostgreSQL.

Si un préfixe de chemin est nécessaire, définir `IPFS_BASE_PATH` avant
la compilation. Next.js l'intègre aux chemins des ressources.

## Référencement et partage

Les valeurs communes sont dans [`site.ts`](../src/app/%28site%29/site.ts).
Le layout public définit `metadataBase`, le modèle de titre et les icônes.
Chaque page définit sa propre URL canonique avec
l'[API Metadata de Next.js](https://nextjs.org/docs/app/api-reference/functions/generate-metadata).
L'accueil fournit aussi les données structurées `WebSite` et `Person` en
[JSON-LD](https://nextjs.org/docs/app/guides/json-ld).

Les trois univers partagent la même URL. Le [sitemap](../src/app/sitemap.ts)
contient donc une seule entrée.
[`robots.txt`](../src/app/robots.ts) indique le sitemap. Les robots peuvent
lire l'en-tête `X-Robots-Tag: noindex, nofollow` de `/admin` et `/api`.
L'authentification de Payload reste responsable du contrôle d'accès.

L'export IPFS conserve les URL publiques pour le référencement.
Les chemins du [manifeste](../src/app/manifest.ts) sont relatifs pour que
les icônes et le lancement fonctionnent aussi sous un préfixe. Les robots
consultent `robots.txt` à la racine du domaine, même sous un préfixe.

### Ajouter une page ou un article

1. Dans le `page.tsx`, exporter `pageMetadata({ path, type, title, description })`
   comme `metadata`, ou renvoyer le même résultat depuis `generateMetadata`
   pour une route paramétrée. Utiliser les mêmes données pour le contenu.
2. Ajouter la page au [sitemap](../src/app/sitemap.ts).

## Contrôles

- `bun run check` : vérifier le code et son formatage avec Biome.
  `bun run format` réécrit les fichiers pour corriger le formatage.
- `bun run typecheck` : générer les types des routes et vérifier le projet
  en TypeScript strict, configurations et scripts compris.
- `bun run build` : vérifier la compilation complète avec Payload.
- `bun run build:ipfs` : vérifier séparément l'export statique et contrôler
  que `out/` contient les ressources du site sans les routes Payload.
- Après un changement des métadonnées, refaire l'export avec
  `IPFS_BASE_PATH=/ipns/example.org bun run build:ipfs`. Vérifier dans
  `out/index.html` les liens vers les icônes et le manifeste, et la cohérence
  de la canonique avec `out/sitemap.xml`.
  Relancer `bun run build:ipfs` pour revenir à un export sans préfixe.

Les deux compilations nécessitent un accès réseau pour télécharger les
polices. Pour une modification visuelle, suivre aussi les [contrôles du thème](theme.md#contrôles).
