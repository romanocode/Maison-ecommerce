# MAISON — E-commerce de mode contemporaine française

> **L'Art de S'habiller**

## Description générale

MAISON est une marque fictive de mode contemporaine française. Ce projet consiste en le développement de sa boutique en ligne, en commençant par la page d'accueil (`index.html`) qui établit le système de design utilisé par le reste de l'équipe.

Le projet fait partie d'un exercice pratique collaboratif de développement web. Chaque membre de l'équipe développe une vue :

| Vue | Fichier | Responsable |
|---|---|---|
| Accueil | `index.html` | (ce dépôt — fait) |
| Catalogue | `catalog.html` | membre 2 |
| Produit | `product.html` | membre 3 |
| Panier | `cart.html` | membre 4 |
| Paiement | `checkout.html` | membre 5 |

## Concept de la marque

MAISON combine l'élégance française, le minimalisme et des vêtements essentiels intemporels. L'identité transmet la sophistication, l'exclusivité, la simplicité et la modernité. Références esthétiques : COS, ARKET, Massimo Dutti et les marques éditoriales de la mode française (sans copier les designs existants).

- **Marché** : France
- **Langue de l'interface** : français
- **Monnaie** : euro (€)

## Objectif du projet

Livrer une page d'accueil professionnelle, prête à présenter à un client, et documenter un système de design (voir [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md)) pour que les vues Catalogue, Produit, Panier et Paiement restent parfaitement cohérentes.

## Technologies utilisées

- HTML5 sémantique
- CSS3 (feuille personnalisée `css/styles.css`, réservée aux ajustements non pratiques en Tailwind)
- **Tailwind CSS via CDN** — décision documentée : le CDN facilite le prototypage et évite toute chaîne de build. Pour la mise en production, il faudrait le remplacer par la CLI Tailwind (fichier `tailwind.config.js` + purge des classes non utilisées).
- JavaScript Vanilla (aucun framework)
- Google Fonts : Cormorant Garamond (titres) + DM Sans (interface)

**Non utilisé volontairement** : React, Next.js, Vue, Angular, TypeScript, Bootstrap, Vite, tout autre framework ou bibliothèque.

## Fonctionnalités implémentées

- Navbar responsive fixe : logotype, navigation principale, recherche, sélecteur FR/EN, compte, panier
- Menu mobile plein écran
- Panneau de recherche (redirige vers le catalogue avec le mot-clé)
- Menu utilisateur déroulant
- Hero éditorial avec photographie de campagne
- Section Nouveautés (4 produits, étiquette NEW, interaction au survol)
- Section Les incontournables (4 produits, étiquette BESTSELLER)
- Bannière éditoriale avec appel à l'action
- Footer trois colonnes + copyright
- Données structurées Schema.org (Organization, WebSite, Product) en JSON-LD
- Design responsive (mobile, tablette, desktop) sans débordement horizontal

**Non implémenté volontairement** : backend, authentification réelle, inventaire réel, paiement. Aucune fonctionnalité n'est simulée comme étant réelle.

## Structure des dossiers

```
maison-ecommerce/
│
├── index.html
│
├── css/
│   └── styles.css
│
├── js/
│   └── main.js
│
├── assets/
│   ├── images/          (hero.jpg, products/ — actuel: photos via URL)
│   └── icons/
│
├── README.md
│
└── DESIGN_SYSTEM.md
```

Remarque : les photographies sont actuellement référencées par URL (banque d'images libre de droits). Pour une livraison finale, télécharger les images dans `assets/images/` et mettre à jour les attributs `src`.

## Instructions pour exécuter le projet

Aucune installation ni build n'est nécessaire.

1. Cloner ou télécharger le dossier `maison-ecommerce/`.
2. Ouvrir `index.html` dans un navigateur.

Ou, pour un serveur local (recommandé) :

```bash
# depuis le dossier maison-ecommerce/
python3 -m http.server 8080
# puis ouvrir http://localhost:8080
```

## Organisation du travail collaboratif

- **Ce dépôt** contient la page d'accueil et le système de design de référence.
- Les autres membres développent leurs vues dans le même dossier, en réutilisant la navbar et le footer existants (copier le bloc `<header>` et `<footer>` de `index.html`).
- Toute nouvelle couleur, typographie, bouton ou style doit respecter [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) et être validé par l'équipe avant ajout.
- Le JavaScript partagé (menu, recherche, compte) se trouve dans `js/main.js` ; ne pas dupliquer cette logique dans d'autres fichiers.

## Flux de travail Git

```
main            → branche stable, toujours livrable
├── feature/…   → une branche par fonctionnalité ou par vue
```

Conventions :

1. Créer une branche depuis `main` : `git checkout -b feature/catalogue`
2. Commits courts et descriptifs : `feat: ajout des filtres du catalogue`
3. Pull Request vers `main` avec revue d'un coéquipier avant fusion
4. Ne jamais travailler directement sur `main`

## État actuel du développement

- [x] Page d'accueil (`index.html`) — terminée
- [x] Système de design (`DESIGN_SYSTEM.md`) — terminé
- [ ] Catalogue (`catalog.html`) — à faire
- [ ] Produit (`product.html`) — à faire
- [ ] Panier (`cart.html`) — à faire
- [ ] Paiement (`checkout.html`) — à faire
