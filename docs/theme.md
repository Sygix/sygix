# Thème du site

Les variables Tailwind v4 sont dans [theme.css](../src/app/%28site%29/theme.css).
Les styles de la page de comparaison sont isolés dans
[preview.css](../src/app/%28site%29/preview.css). Le thème est chargé par le
layout du site public uniquement.

## Univers et couleurs

L'attribut `data-world` de `<html>` choisit la palette. Le sélecteur conserve
le choix dans l'onglet courant quand le stockage de session est disponible.

| Valeur | Univers | Fond      | Texte     | Secondaire | Accent    | Filet       |
| ------ | ------- | --------- | --------- | ---------- | --------- | ----------- |
| `0`    | Code    | `#0B0A09` | `#F8EFDF` | `#C0BBB4`  | `#FF8338` | `#FFFFFF2E` |
| `1`    | IA      | `#EAE5FF` | `#1D1241` | `#484160`  | `#602BC4` | `#25174F44` |
| `2`    | Web3    | `#030F0E` | `#E6FFF6` | `#B2CBC4`  | `#5FF3BC` | `#FFFFFF2E` |

Utiliser `bg-background`, `text-foreground`, `text-muted`, `text-accent` et
`border-line` pour les composants. Sur un fond `bg-accent`, utiliser
`text-on-accent`. Les neuf encres `tone-0` à `tone-8` suivent l'ordre de
luminance des gravures. Les illustrations WebP sont déjà colorées.

## Typographie

Les polices sont locales, au format WOFF2. `font-display` utilise Cormorant
Garamond (400, italique 400, 700), `font-sans` DM Sans (400 et 700) et
`font-mono` DM Mono (400).

Les tailles de texte sont fixes en `rem` à chaque palier. Le corps utilise
`text-base`, puis `text-lg` dès 1 280 px et `text-xl` dès 1 536 px. La taille
du héros dépend aussi de la hauteur disponible. Les dimensions ci-dessous
sont celles des écrans de comparaison du guide v19.

| Écran en px   | `text-hero` Code et IA | `text-hero` Web3 | `text-section` | `text-body` |
| ------------- | ---------------------: | ---------------: | -------------: | ----------: |
| 390 × 844     |                3,5 rem |            3 rem |          3 rem |       1 rem |
| 768 × 1 024   |                  6 rem |          3,5 rem |          3 rem |       1 rem |
| 1 440 × 900   |                  9 rem |          6,5 rem |        4,5 rem |   1,125 rem |
| 1 920 × 1 080 |                 11 rem |          7,5 rem |       5,25 rem |    1,25 rem |

La section **Mesures** de l'accueil affiche les valeurs calculées par le
navigateur. La taille racine suit les préférences du lecteur.

## Mise en page

`max-w-shell` limite l'accueil à 1 540 px, `max-w-content` les collections
à 1 260 px et `max-w-reading` la lecture à 735 px. Utiliser `px-gutter`
pour les marges, `py-section` entre les sections et `min-h-target` pour
les cibles interactives. Les marges et la taille des illustrations restent
fluides. Les variantes `mobile:` et `desktop:` se rejoignent à 740 px ;
`compact:` s'applique jusqu'à 850 px inclus.

Pour vérifier une évolution, comparer les trois univers aux quatre tailles
du tableau, puis vérifier le passage à 740/741 px et à 850/851 px. Le kit
de référence v19 reste local dans `docs/references/`.
