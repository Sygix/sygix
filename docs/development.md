# Développement

Next.js App Router avec Turbopack réunit le site public (`src/app/(site)`)
et Payload (`src/app/(payload)`). Seul le site charge le [thème Tailwind](theme.md).

`src/app` ne contient que les routes. Le reste du site a un dossier par rôle, avec
son alias :

| Dossier          | Alias          | Contenu                                  |
| ---------------- | -------------- | ---------------------------------------- |
| `src/assets`     | `@assets/`     | polices, images et styles                |
| `src/components` | `@components/` | composants                               |
| `src/config`     | `@config/`     | identité du site, univers et textes      |
| `src/lib`        | `@lib/`        | fonctions partagées et cartes de partage |
| `src/stores`     | `@stores/`     | état partagé dans le navigateur          |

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

`withPayload` ajoute à toutes les routes des en-têtes qui servent au thème de
l'administration. Avec `Critical-CH`, Chrome refait la première requête de
chaque visite. `next.config.ts` limite donc ces en-têtes à `/admin`.

## Export IPFS

`bun run build:ipfs` prépare une copie du site dans `.ipfs/` et écrit
l'export dans `out/`. Next.js compile toutes les routes de `src/app/` : la copie
exclut celles de Payload, qui ont besoin d'un serveur. Ajouter tout nouveau dossier
du site à la liste de `scripts/build-ipfs.ts`.
Le contenu doit être disponible à la compilation. L'export ne doit dépendre
ni d'un serveur Payload ni d'un accès direct à PostgreSQL.

Si un préfixe de chemin est nécessaire, définir `IPFS_BASE_PATH` avant
la compilation. Next.js l'intègre aux chemins des ressources.

## Version du site

`version` dans `package.json` suit le code du site, à partir de `3.0.0`. Elle
augmente à chaque changement mis en ligne, hors contenu : correctif pour une
correction, mineure pour une nouveauté, majeure pour une refonte.

La lire depuis `@config/version`. Dans `site.ts`, elle enverrait tout
`package.json` aux visiteurs, car des composants client importent ce fichier.

Chaque page l'indique dans `<meta name="version">`. L'export IPFS s'en sert aussi
comme identifiant de compilation, à la place de la valeur aléatoire de Next.js :
le même code donne les mêmes pages. Seule la page 404 par défaut de Next.js peut
varier d'un export à l'autre, car l'ordre de ses balises n'est pas fixe. Une page
404 propre au site est à prévoir pour que la même version garde la même adresse
IPFS.

Deux exports de code différent avec le même numéro partagent cet identifiant : un
onglet déjà ouvert ne détecte alors pas le nouveau. Augmenter la version à chaque
mise en ligne évite ce cas.

## Mesure d'audience

`AnalyticsScript` charge [Umami](https://umami.is/docs) quand
`UMAMI_SCRIPT_URL` et `UMAMI_WEBSITE_ID` sont définis à la compilation. Sans ces
variables, aucun script n'est ajouté. Umami reçoit les pages vues, les Core Web
Vitals, les erreurs JavaScript et les événements du site.

- L'étiquette `web 3.0.0` ou `ipfs 3.0.0` indique d'où vient la visite et la version
  consultée. Dans Umami, filtrer l'étiquette avec « contient » pour regrouper les
  versions. Les erreurs n'ont pas d'étiquette : elles portent la version (`release`)
  et `web` ou `ipfs` (`environment`).
- Le site avec serveur n'envoie rien hors du domaine de `site.ts`. L'export IPFS accepte
  tous les domaines, car chaque passerelle a le sien. `normalizeIpfsUrl` retire
  `/ipfs/<adresse>` des URL pour qu'une page garde le même nom partout.
- Les événements et leurs données sont typés dans
  [`track.ts`](../src/lib/track.ts) : choix d'un univers et clic sur
  un lien externe. Ajouter les nouveaux au même endroit.
- Ne pas poser `data-umami-event` sur un lien interne : Umami annule le clic et recharge
  toute la page, sans passer par `next/link`.

## Référencement et partage

Les valeurs communes sont dans [`site.ts`](../src/config/site.ts).
Le layout public définit `metadataBase`, le modèle de titre et les icônes.
Chaque page définit sa propre URL canonique et ses cartes de partage avec
l'[API Metadata de Next.js](https://nextjs.org/docs/app/api-reference/functions/generate-metadata).
L'accueil fournit aussi les données structurées `WebSite` et `Person` en
[JSON-LD](https://nextjs.org/docs/app/guides/json-ld).

Les trois univers partagent la même URL. Le [sitemap](../src/app/sitemap.ts)
contient donc une seule entrée.
[`robots.txt`](../src/app/robots.ts) indique le sitemap. Les robots peuvent
lire l'en-tête `X-Robots-Tag: noindex, nofollow` de `/admin` et `/api`.
L'authentification de Payload reste responsable du contrôle d'accès.

L'export IPFS conserve les URL publiques pour le référencement et les cartes.
Les chemins du [manifeste](../src/app/manifest.ts) sont relatifs pour que
les icônes et le lancement fonctionnent aussi sous un préfixe. Les robots
consultent `robots.txt` à la racine du domaine, même sous un préfixe.

### Ajouter une page ou un article

1. Dans le `page.tsx`, exporter `pageMetadata({ path, type, title, description })`
   comme `metadata`, ou renvoyer le même résultat depuis `generateMetadata`
   pour une route paramétrée. Utiliser les mêmes données pour le contenu.
2. À côté de la page, créer `opengraph-image.tsx` (1200 × 630) et
   `twitter-image.tsx` (1200 × 600) selon la
   [convention de Next.js](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image).
   Chaque fichier passe les données de la page à
   [`renderCard`](../src/lib/social/render-card.tsx). Next.js ajoute
   les balises avec l'URL absolue, le type, les dimensions et le texte alternatif.
3. Ajouter la page au [sitemap](../src/app/sitemap.ts).

`renderCard` reçoit une carte `home` (titre, partie accentuée, rôle) ou
`content` (titre, résumé) et son univers : `code`, `ia` ou `web3`.
[`worlds.ts`](../src/lib/social/worlds.ts) lui associe des couleurs, une
lumière, une trame et une description de la gravure. IA place la gravure à gauche
et la retourne. L'accueil reste en Code : les trois univers partagent son URL et un
réseau social ne connaît pas le choix du visiteur.

Aucun texte n'est incrusté dans une image. La taille du titre s'adapte à sa
longueur, puis le texte est coupé par des points de suspension. `fit-text.ts`
choisit cette taille avec des largeurs de caractères approchées, car
`ImageResponse` n'ajuste pas le texte à son cadre.

Sur une page sans paramètre, `generateImageMetadata` renvoie `cardMetadata` :
l'image a un texte alternatif tiré de la carte et une extension, qui donne le bon
type de fichier dans l'export statique. Sur une route
paramétrée, l'export statique refuse `generateImageMetadata`. Exporter alors
`alt`, `size`, `contentType` et `generateStaticParams` depuis le fichier
d'image, qui est exporté sans extension.

Le rendu fonctionne à la compilation et à la demande avec le runtime Node.js.
Il utilise les TTF de Cormorant Garamond et DM Sans que Google Fonts sert hors
des navigateurs, car le moteur ne lit pas le format WOFF2 de `next/font`. Next.js
conserve ces fichiers dans `.next/cache`. Sans ce dossier, la première carte générée
en production a besoin du réseau. Aucun fichier de police à versionner.

Le moteur a d'autres limites, traitées dans `src/lib/social/` :

- Il ne lit pas OKLCH. `colors.ts` choisit les tons de chaque univers, lit leur
  valeur dans `theme.css` et la convertit en sRGB avec
  [`oklch.ts`](../src/lib/oklch.ts). Un ton absent du thème arrête la génération.
- Il ne décode pas le WebP. `images.ts` convertit les gravures et les emblèmes en PNG.
- Écrire en entier les chemins lus par `colors.ts` et `images.ts`, pour que Next.js
  ne joigne que ces fichiers à la route.
- DM Sans n'a pas l'espace fine insécable. Le résumé la remplace par une espace
  insécable.
- Les images sont intégrées au PNG avec `<img>`, hors du navigateur.
  `biome.json` désactive `noImgElement` pour `card-frame.tsx` seulement.

## Contrôles

- `bun run check` : vérifier le code et son formatage avec Biome.
  `bun run format` réécrit les fichiers pour corriger le formatage.
- `bun run typecheck` : générer les types des routes et vérifier le projet
  en TypeScript strict, configurations et scripts compris.
- `bun run preview:cards` : écrire dans `.cards/` l'accueil, un titre long et un
  article de test, dans les trois univers et les deux formats, pour les regarder.
  Ce script temporaire partira quand de vrais articles existeront.
- `bun run build` : vérifier la compilation complète avec Payload.
- `bun run build:ipfs` : vérifier séparément l'export statique et contrôler
  que `out/` contient les ressources du site sans les routes Payload.
- Après un changement des métadonnées, refaire l'export avec
  `IPFS_BASE_PATH=/ipns/example.org bun run build:ipfs`. Vérifier dans
  `out/index.html` les liens vers les icônes et le manifeste, les URL
  absolues des cartes et la cohérence de la canonique avec `out/sitemap.xml`.
  Relancer `bun run build:ipfs` pour revenir à un export sans préfixe.

Les deux compilations nécessitent un accès réseau pour télécharger les
polices. Pour une modification visuelle, suivre aussi les [contrôles du thème](theme.md#contrôles).
