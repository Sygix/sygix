# Thème du site

Tailwind CSS v4 passe par `@tailwindcss/postcss`. Le site public utilise
un seul fichier CSS : `src/assets/styles/theme.css`. Y regrouper le thème,
les styles de base et quelques propriétés globales. Tailwind lit les classes
dans `src/app/(site)` et `src/components`.

Construire les composants réutilisables uniquement avec des classes
Tailwind. Ne pas ajouter de CSS propre à un composant ni de variable de
thème à usage unique comme `text-hero`.

## Couleurs

Définir les valeurs OKLCH dans les palettes de `theme.css`. Les tons
neutres sont légèrement teintés. Les neuf nuances de chaque nuancier
vont de `100` à `900`. Les nuances supplémentaires servent aux surfaces,
aux textes et aux filets.

L'attribut `data-world` de `<html>` sélectionne les alias utilisés par les
composants. Référencer une nuance avec `var()` et, pour la transparence,
utiliser `--alpha()` sans recopier la valeur de la couleur.

| Classe                       | Code               | IA                      | Web3               |
| ---------------------------- | ------------------ | ----------------------- | ------------------ |
| `bg-background`              | `neutral-950`      | `violet-50`             | `emerald-950`      |
| `text-foreground`            | `neutral-100`      | `violet-950`            | `neutral-50`       |
| `text-secondary`             | `neutral-300`      | `neutral-700`           | `neutral-200`      |
| `text-primary`, `bg-primary` | `orange-400`       | `violet-600`            | `emerald-300`      |
| `text-on-primary`            | `background`       | `white`                 | `background`       |
| `border-line`                | `white` à 18,039 % | `violet-850` à 26,667 % | `white` à 18,039 % |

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

Ranger les images des composants dans `src/assets/images/`.
Les icônes du manifeste et `favicon.ico` gardent des URL stables dans
`public/`. Les [cartes de partage](development.md#ajouter-une-page-ou-un-article)
composent la gravure et l'emblème de leur univers avec les textes de la page.
Le rendu produit un PNG de 1200 × 630 pour Open Graph et de 1200 × 600
pour Twitter/X.

## Mise en page

Le [layout public](../src/app/%28site%29/layout.tsx) applique `font-sans`,
`text-base`, `text-foreground` et `bg-background` à `<html>`. Le corps du
texte et l'introduction héritent de 1 rem à toutes les largeurs. Garder la
taille racine définie par le navigateur.

Exprimer les tailles de texte en `rem` avec les classes Tailwind. Partir de
la plus petite largeur puis utiliser les préfixes Tailwind. Le héros passe
à deux colonnes à `md`. Garder les marges et les images fluides. Utiliser
des unités relatives, sans seuils arbitraires ni variantes par appareil.

| Préfixe                 | `xs` | `sm` | `md` | `lg` | `xl` | `2xl` | `3xl` | `4xl` |
| ----------------------- | ---- | ---- | ---- | ---- | ---- | ----- | ----- | ----- |
| Largeur minimale en rem | 30   | 40   | 48   | 64   | 80   | 96    | 120   | 160   |

`theme.css` complète l'échelle native avec `xs`, `3xl` et `4xl`.

## Contrôles

Comparer les trois univers sur écran étroit et large, puis de part et
d'autre de chaque seuil. Vérifier les retours à la ligne, le contraste
sur les fonds accentués et l'absence de débordement des images. Contrôler
que les polices sont servies par le site. Garder `docs/references/` en local.
