# Thème du site

Tailwind CSS v4 passe par `@tailwindcss/postcss`. Le site public utilise
un seul fichier CSS : `src/app/(site)/assets/styles/theme.css`. Y regrouper
le thème, les styles de base et quelques propriétés globales.

Construire les composants réutilisables uniquement avec des classes
Tailwind. Ne pas ajouter de CSS propre à un composant ni de variable de
thème à usage unique comme `text-hero`.

## Couleurs

Définir les couleurs en OKLCH. Les gammes `orange`, `violet` et `emerald`
vont de `100` à `900`, du plus clair au plus sombre. L'attribut `data-world`
de `<html>` détermine la palette et son accent :

- **Code** : `orange-400`
- **IA** : `violet-600`
- **Web3** : `emerald-300`

Dans les composants, utiliser les alias communs aux trois univers :
`bg-background`, `text-foreground`, `text-muted` et `border-line`.
Pour l'accent, utiliser `text-accent` ou associer `bg-accent` à `text-on-accent`.

## Polices et images

Déclarer Cormorant Garamond, DM Sans et DM Mono avec `next/font/google`
dans `src/app/(site)/assets/fonts/index.ts`. Next.js télécharge les fichiers
à la compilation et les sert avec le site. Ne versionner aucun binaire de
police. Conserver les [licences](../public/licenses/).

Ranger les images dans `src/app/(site)/assets/images/`.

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
