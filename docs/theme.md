# Thème du site

Tailwind CSS v4 passe par `@tailwindcss/postcss`. Le site public utilise
un seul fichier CSS : `src/assets/styles/theme.css`. Y regrouper le thème,
les styles de base et quelques propriétés globales. Tailwind lit les classes
dans `src/app/(site)` et `src/components`.

Construire les composants réutilisables uniquement avec des classes
Tailwind. Ne pas ajouter de CSS propre à un composant ni de variable de
thème à usage unique comme `text-hero`.

## Composants

Créer un dossier par composant dans `src/components/`.
Garder les éléments propres à un composant dans son dossier, avec un
fichier par élément. Par exemple, `sections/hero/` regroupe le héros, son
titre, sa gravure et ses actions. Réexporter les composants partagés
depuis les `index.ts` de `components`, `sections` et `elements`. Dans un
même dossier, importer les fichiers voisins avec `./` pour éviter les cycles.
Ailleurs, utiliser l'[alias du dossier](development.md), comme `@components/`.

```tsx
import { ButtonLink, Icon, Text } from "@components/elements";
```

Les composants sont rendus sur le serveur. Réserver `"use client"` à ceux
qui utilisent un état, un effet ou un événement.

- `UnstyledButton` conserve les attributs natifs et prend `type="button"`
  par défaut. `Button` ajoute les variantes `primary` et `secondary`.
- `UnstyledLink` choisit la balise selon l'URL. Une page du site passe par
  `next/link`. Une ancre `#` et une URL complète (`https:`, `mailto:`)
  rendent un `<a>` natif : le focus suit alors la cible de l'ancre. Les liens
  `http` et `https` s'ouvrent dans un nouvel onglet. `openNewTab` force ou
  désactive ce choix. Un nouvel onglet est signalé par le curseur
  `cursor-newtab` et, pour les lecteurs d'écran, par `site.newTabNotice`, ajouté
  au texte du lien ou à son `aria-label`. `ButtonLink` reste un lien et partage
  les variantes et les formes de `Button` via `buttonClasses`.
- `UnstyledText` rend un `span` ou un paragraphe avec `as="p"`. `Text`
  ajoute les variantes `default`, `primary` et `secondary`. `UnderlinedText`
  souligne le texte en permanence ou au survol avec `underline="hover"`.

Utiliser `clsxm` pour combiner les classes conditionnelles et résoudre
les conflits Tailwind. Placer `className` en dernier pour laisser le
composant appelant personnaliser le résultat. Garder une simple chaîne
pour les classes fixes.

## Univers

L'attribut `data-world` de `<html>` vaut `code`, `ia` ou `web3`. Les variantes
Tailwind du même nom adaptent les classes à l'univers actif. Les placer avant
les préfixes de largeur, par exemple `ia:md:pl-6`.

Le HTML statique contient les trois univers et le CSS affiche l'actif.
`EachWorld` rend un contenu par univers, suivi d'une espace pour ne pas coller
leurs textes dans le HTML. `WorldOnly` réserve le sien à un seul univers. Écrire
le balisage commun une fois, autour de `EachWorld` :

```tsx
<Text as="p">
  <EachWorld>{({ id }) => contents[id].intro}</EachWorld>
</Text>;
```

`worlds.ts` contient l'identité visuelle fixe. Les textes sont dans
`world-contents.ts` et passent en props depuis `page.tsx`.

`WorldScript` applique le choix conservé dans `localStorage` avant le premier
affichage. Il ajoute aussi une balise `theme-color` en tête de `<head>` : le
navigateur retient la première, et celle de Next.js reste intacte pour
l'hydratation.

Le store Zustand `useWorldStore` change d'univers et fournit l'état accessible.
Ne pas l'utiliser pour choisir une classe ou un contenu visible. Son middleware
`persist` garde le choix dans `localStorage` pour la visite suivante. `WorldSync`
le relit après l'hydratation, puis répercute chaque changement sur `data-world` et
`theme-color`. Chaque onglet ouvert garde son univers.

`WorldScript` lit la valeur écrite par `persist` : si son format change, adapter les
deux. Une valeur inconnue est ignorée. Si le navigateur bloque le stockage, le choix
reste actif sur la page.

`themeColor` dans `site.ts` recopie la couleur `bg-background` de l'univers Code,
car le manifeste et la balise `theme-color` de Next.js ne lisent pas le CSS. Les
modifier ensemble.

## Défilement

`SmoothScroll` active Lenis dans le layout public pour la molette, le clavier
et les ancres. Le défilement reste natif au doigt, dans les zones à défilement
interne et quand le visiteur réduit les animations. Dans ce dernier cas, Lenis est
détruit : son option `respectReducedMotion` coupe l'animation, mais laisse le
défilement géré par JavaScript. Un retour arrière arrête l'animation en cours pour
garder la position restaurée par le navigateur.

## Couleurs

Définir les valeurs OKLCH dans les palettes de `theme.css`. Les tons
neutres sont légèrement teintés. Les neuf nuances de chaque nuancier
vont de `100` à `900`. Les nuances supplémentaires servent aux surfaces,
aux textes et aux filets.

L'attribut `data-world` sélectionne les alias utilisés par les composants.
Référencer une nuance avec `var()` et, pour la transparence, utiliser
`--alpha()` sans recopier la valeur de la couleur.

| Classe                       | Code               | IA                      | Web3               |
| ---------------------------- | ------------------ | ----------------------- | ------------------ |
| `bg-background`              | `neutral-950`      | `violet-50`             | `emerald-950`      |
| `text-foreground`            | `neutral-100`      | `violet-950`            | `neutral-50`       |
| `text-secondary`             | `neutral-300`      | `neutral-700`           | `neutral-200`      |
| `text-primary`, `bg-primary` | `orange-400`       | `violet-600`            | `emerald-300`      |
| `text-on-primary`            | `background`       | `white`                 | `background`       |
| `border-line`                | `white` à 18,039 % | `violet-850` à 26,667 % | `white` à 18,039 % |

## Fonds

Les fonds de `Backdrop` sont des classes `@utility` de `theme.css` :

| Classe    | Rendu                              | Univers    |
| --------- | ---------------------------------- | ---------- |
| `bg-glow` | lueur de la primaire               | Code, Web3 |
| `bg-halo` | halo blanc et voile de la primaire | IA         |
| `bg-dots` | trame de points                    | Code, IA   |
| `bg-grid` | grille                             | Web3       |

Chacune regroupe l'image, sa couleur et, pour les motifs, la taille et le masque.
Elle ne fixe pas l'univers : le composant choisit avec une variante, comme
`bg-dots web3:bg-grid`. Déclarer toute nouvelle classe `bg-*` dans `clsxm`, qui
la prendrait sinon pour une couleur de fond.

## Ombres

Définir les ombres réutilisables dans `@theme` avec `--shadow-*` et
utiliser la classe Tailwind correspondante dans les composants.
`shadow-glow` applique un halo de `0.9375rem` dans la couleur primaire
de l'univers actif à 45 % d'opacité.

## Polices et images

Déclarer Cormorant Garamond, DM Sans et DM Mono avec `next/font/google`
dans `src/assets/fonts/index.ts`. Next.js télécharge les fichiers
à la compilation et les sert avec le site. Ne versionner aucun binaire de
police. Conserver les [licences](../public/licenses/).

En attendant Cormorant Garamond, `Cormorant Times` et `Cormorant Noto` donnent
sa largeur à la police du système : Times New Roman ou Liberation Serif, sinon
Noto Serif sur Android. Le titre garde ainsi le même nombre de lignes et la
page ne saute pas. Le repli automatique de `next/font` ne connaît que Times New
Roman et n'a pas de réglage pour l'italique, d'où `adjustFontFallback: false`.
Si la police des titres change, recalculer `size-adjust` (largeur de la police
divisée par celle du repli), puis `ascent-override` et `descent-override`
(métriques de la police divisées par `size-adjust`).

Ranger les images des composants dans `src/assets/images/`.
Les icônes du manifeste et `favicon.ico` gardent des URL stables dans
`public/`. Les [cartes de partage](development.md#ajouter-une-page-ou-un-article)
composent la gravure et l'emblème de leur univers avec les textes de la page.
Le rendu produit un PNG de 1200 × 630 pour Open Graph et de 1200 × 600
pour Twitter/X.

Les gravures du héros passent par `next/image` en qualité 90. Chaque
`hero-*-blur.svg` contient une miniature WebP de 32 px, floutée et affichée
pendant le chargement. Le flou automatique de Next.js noircit les zones
transparentes. `PlaceholderScript` retire la miniature des images de
`next/image` dès qu'elles sont prêtes, sans attendre l'hydratation. Quand une
gravure change, refaire les miniatures avec `bun run generate:thumbnails`.

Les gravures restent en `loading="lazy"` : le navigateur ne télécharge que celle
de l'univers affiché, au prix d'un départ un peu plus tardif. L'export IPFS n'a pas
de serveur pour redimensionner les images et sert donc les gravures d'origine.

L'emblème du header s'affiche jusqu'à 80 px. Avec `width={120}`, `next/image`
sert un fichier de 128 px, ou de 256 px sur un écran dense, pour garder ses
détails nets.

## Mise en page

Le [layout public](../src/app/%28site%29/layout.tsx) applique `font-sans`,
`text-base`, `text-foreground` et `bg-background` à `<html>`. Le corps du
texte et l'introduction héritent de 1 rem à toutes les largeurs. Garder la
taille racine définie par le navigateur.

Privilégier les échelles natives de Tailwind pour les tailles, les espacements
et les largeurs. Choisir le palier le plus proche de la maquette. Réserver les
valeurs entre crochets aux besoins sans équivalent, comme les masques SVG,
la découpe du bouton Code ou `env(safe-area-inset-bottom)`.

Exprimer les tailles de texte en `rem`. Pour les grands titres, `text-10xl`
(10 rem) et `text-11xl` (12 rem) prolongent l'échelle après `text-9xl`.
`leading-display` resserre les lignes des grands titres en Cormorant Garamond.

Partir de la plus petite largeur puis utiliser les préfixes Tailwind, sans
seuils arbitraires ni variantes par appareil. La gravure occupe l'espace
disponible au-dessus du texte. À partir de `md`, la grille du héros lui
réserve une colonne. `aspect-square` conserve ses proportions.

| Préfixe                 | `xs` | `sm` | `md` | `lg` | `xl` | `2xl` | `3xl` | `4xl` |
| ----------------------- | ---- | ---- | ---- | ---- | ---- | ----- | ----- | ----- |
| Largeur minimale en rem | 30   | 40   | 48   | 64   | 80   | 96    | 120   | 160   |

`theme.css` complète l'échelle native avec `xs`, `3xl` et `4xl`.

Les échantillons de `theme-samples/` sont provisoires, en attendant les vraies
pages. Ils mesurent les couleurs et les tailles affichées dans le navigateur.

## Contrôles

Comparer les trois univers sur écran étroit et large, puis de part et
d'autre de chaque seuil. Vérifier les retours à la ligne, le contraste
sur les fonds accentués et l'absence de débordement des images. Contrôler
que les polices sont servies par le site. Garder `docs/references/` en local.
