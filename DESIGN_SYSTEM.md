# MAISON — Système de design

> Document de référence officiel pour toute l'équipe. Les développeurs des vues Catalogue, Produit, Panier et Paiement **doivent** suivre ces règles. Aucune nouvelle couleur, typographie, bouton ou style ne doit être introduit sans validation de l'équipe.

---

## 1. Identité visuelle de MAISON

MAISON est une marque de mode contemporaine française. Son identité visuelle repose sur la sobriété : fonds neutres, photographie éditoriale, typographie serif à fort caractère, larges espaces blancs et détails précis. Le luxe se exprime par la retenue — jamais par la surcharge.

## 2. Concept et personnalité de marque

- **Slogan** : L'Art de S'habiller
- **Personnalité** : sophistiquée, exclusive, simple, moderne
- **Ton éditorial** : phrases courtes, élégantes, jamais commerciales agressives
- **À éviter** : couleurs saturées, dégradés, ombres exagérées, emojis, animations spectaculaires, texte centré en masse

## 3. Palette de couleurs (tokens)

| Token | HEX | Usage |
|---|---|---|
| `noir` | `#171717` | Texte principal, fond du footer, boutons primaires |
| `ivory` | `#F7F5F0` | Fond principal des pages |
| `sable` | `#D8D0C4` | Fonds de cartes, séparateurs doux, placeholders d'images |
| `taupe` | `#A69A89` | Étiquettes de section, libellés secondaires, accents discrets |
| `blanc` | `#FFFFFF` | Cartes sur fond ivoire, surfaces de contraste |

Définis comme tokens Tailwind dans le `tailwind.config` de chaque page (`colors.noir`, `colors.ivory`, `colors.sable`, `colors.taupe`, `colors.blanc`). Utiliser uniquement ces cinq couleurs et leurs opacités (`text-noir/60`, `border-noir/10`, etc.).

## 4. Tipographies et hiérarchie

Familles Google Fonts :

- **Cormorant Garamond** — titres, slogans, éléments de marque. Token Tailwind : `font-titre`
- **DM Sans** — navigation, boutons, descriptions, textes courants. Token Tailwind : `font-texte`

Hiérarchie (desktop → mobile) :

| Niveau | Desktop | Mobile | Poids |
|---|---|---|---|
| H1 | 48–64 px | 36–40 px | Cormorant 500, interligne 1.1 |
| H2 | 32–40 px | 28–32 px | Cormorant 500, interligne 1.15 |
| H3 | 22–28 px | 20 px | DM Sans 500 |
| Texte | 14–16 px | 14 px | DM Sans 400, interligne 1.5–1.6 |
| Étiquettes | 11–12 px | 11 px | DM Sans 500, majuscules, `tracking-[0.2em]` |

## 5. Système d'espacement

Base multiple de 4 px. Utiliser les échecs Tailwind (`p-4` = 16 px, `mt-6` = 24 px, etc.).

- Conteneur de page : `max-w-7xl` avec `px-4 sm:px-6 lg:px-8`
- Séparation entre sections : `py-16 md:py-24`
- Espacement interne des cartes : `gap-5 md:gap-8`
- Espacement généreux privilégié ; ne jamais compresser pour « faire tenir »

## 6. Boutons

**Bouton principal** (`.btn-principal`, défini dans `css/styles.css`) :

- Fond `noir`, texte `ivory`, bordure `noir`
- `text-[12px] uppercase tracking-[0.18em]`, padding `16px 36px`
- Hover : fond transparent, texte `ivory` (ou `noir` sur fond clair — ajouter la classe `sur-clair`)
- Aucun arrondi (angles droits), aucune ombre

**Bouton secondaire / lien d'action** :

- Texte `12px` majuscules avec bordure inférieure `border-b border-noir`
- Hover : couleur et bordure passent à `taupe`

Ne jamais créer de bouton avec un autre style sans validation.

## 7. Liens

- Navigation (`.nav-lien`) : `12px` majuscules `tracking-[0.18em]`, soulignement animé au survol (1 px, de gauche à droite), hover `taupe`
- Footer (`.footer-lien`) : `ivory` à 75 % d'opacité, hover `sable`, aucun soulignement
- Liens de contenu : même couleur que le texte, bordure inférieure fine au survol

## 8. Navbar

Structure fixe (`fixed top-0`) réutilisable dans les cinq vues — copier le bloc `<header id="navbar">` de `index.html` :

- Hauteur : `h-16` (mobile) / `h-20` (desktop)
- Fond `ivory/95` avec flou (`backdrop-blur`), bordure inférieure `noir/10`
- Layout : navigation à gauche (desktop) · logotype centré · actions à droite
- Logotype : Cormorant, `tracking-[0.35em]`, 24–30 px, lien vers `index.html`
- Actions : recherche, FR/EN, compte, panier (icônes SVG 20 px, stroke 1.5)
- Le panneau de recherche et le menu utilisateur s'ouvrent sous la barre

## 9. Footer

Fond `noir`, texte `ivory`. Copier le bloc `<footer>` de `index.html` :

- Quatre colonnes sur desktop (marque + 3 colonnes de liens), deux colonnes sur mobile
- Titres de colonnes : `11px` majuscules `taupe tracking-[0.2em]`
- Liens : `.footer-lien`, `14px`
- Barre finale : copyright `© 2026 MAISON. Tous droits réservés.` + bordure supérieure `ivory/15`

## 10. Cartes de produits

Structure standard (`.carte-produit`) — identique dans toutes les sections :

```
<a href="product.html">
  <div class="relative overflow-hidden bg-sable aspect-[3/4] mb-4">
    <img … class="group-hover:scale-[1.04] transition-transform duration-700">
    <span> Étiquette (optionnelle) </span>
  </div>
  <h3 class="text-sm font-medium">Nom</h3>
  <p class="text-sm text-noir/60 mt-1">Prix,00 €</p>
</a>
```

- Ratio d'image : `3/4`, `object-cover`, fond `sable` pendant le chargement
- Étiquette : `10px` majuscules `tracking-[0.2em]`, coin supérieur gauche
  - `NEW` : fond `noir`, texte `blanc`
  - `BESTSELLER` : fond `taupe`, texte `blanc`
- Hover : zoom d'image léger (échelle 1.04, 700 ms) — jamais d'effet plus fort
- Grille : 4 colonnes en desktop (`grid md:grid-cols-4`), défilement horizontal sur mobile

## 11. Formulaires et inputs

- Fond transparent, bordure inférieure `noir/30` (pas de boîte complète)
- Texte `14px` DM Sans, placeholder `noir/40`
- `focus` : contour 1 px `noir` avec décalage 3 px (voir styles globaux)
- Étiquettes : style « étiquette » (11–12 px majuscules)
- Boutons de formulaire : `.btn-principal` uniquement

## 12. Images

- Toujours avec `alt` descriptif en français (décrire la scène, pas « image de… »)
- `loading="lazy"` sauf sur l'image du hero (`fetchpriority="high"`)
- `object-cover` systématique, conteneur avec fond `sable`
- Photographies : lumière naturelle, tons neutres, style éditorial, jamais de fond saturé

## 13. Règles responsive

Points de rupture Tailwind standard : `sm` 640 px · `md` 768 px · `lg` 1024 px

- **Mobile** : navbar avec menu hamburger plein écran ; hero `h-[78vh]` texte en bas ; produits en carrousel horizontal (`overflow-x-auto`) ; footer 2 colonnes
- **Tablette (`sm`–`md`)** : produits à ~45 % de largeur ; navbar complète visible dès `md`
- **Desktop (`md`+)** : grilles 4 colonnes ; hero centré verticalement ; footer 4 colonnes
- Interdit : débordement horizontal (vérifier chaque section), texte sous 11 px

## 14. Conventions de nommage CSS

- Classes utilitaires Tailwind directement dans le HTML (prioritaire)
- CSS personnalisé dans `css/styles.css` uniquement pour les états complexes ; noms en **kebab-case français** sans accents, préfixés par rôle : `.btn-principal`, `.nav-lien`, `.footer-lien`, `.menu-mobile-lien`, `.carte-produit`, `.grille-produits`
- IDs JavaScript en camelCase : `btnRecherche`, `menuCompte`, `panneauRecherche`

## 15. Composants réutilisables

| Composant | Où le trouver | Réutilisation |
|---|---|---|
| Navbar complète | `<header id="navbar">` dans `index.html` | Les 5 vues |
| Menu mobile | `<nav id="menu-mobile">` dans `index.html` | Les 5 vues |
| Footer complet | `<footer>` dans `index.html` | Les 5 vues |
| Carte produit | `.carte-produit` (section 10) | Accueil, Catalogue |
| Bouton principal | `.btn-principal` | Toutes les vues |
| Lien « Tout voir » | bordure inférieure, section 6 | Accueil, Catalogue |
| Logique JS partagée | `js/main.js` | Les 5 vues |

Pour réutiliser la navbar/footer : copier le bloc HTML tel quel, conserver les IDs (la logique `main.js` s'y accroche) et inclure `<script src="js/main.js"></script>` avant `</body>`.

## 16. Règles de consistence visuelle

1. N'utiliser que les 5 couleurs de la palette — jamais d'autre teinte
2. Aucun dégradé, aucune ombre portée forte, aucun arrondi sur les conteneurs
3. Toute nouvelle classe personnalisée passe d'abord par la revue de l'équipe
4. Les textes de marque (titres, slogans) sont toujours en Cormorant ; l'interface toujours en DM Sans
5. Les étiquettes sont toujours en majuscules avec espacement de lettres large
6. Toute image a un `alt` descriptif en français
7. Les prix s'affichent au format `123,00 €` (virgule décimale, espace insécable avant €)
8. Les liens vers les autres vues pointent vers : `catalog.html`, `product.html`, `cart.html`, `checkout.html`
9. Tester chaque modification sur mobile, tablette et desktop avant de fusionner
10. En cas de doute, se référer à `index.html` — c'est l'implémentation de référence
