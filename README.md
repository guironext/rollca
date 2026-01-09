# ROLLCA BIO - Site E-commerce

Site web e-commerce pour la vente de jus et repas ivoiriens bio sous la marque ROLLCA BIO.

## Fonctionnalités

### Section Publique
- **Catalogue de produits** : Affichage des jus et repas avec images, descriptions et prix
- **Filtrage par catégorie** : Jus ou Repas
- **Panier d'achat** : Ajout, modification et suppression d'articles
- **Passage de commande** : Formulaire de commande avec informations de livraison

### Section Administrateur
- **Authentification** : Connexion sécurisée pour l'administration
- **Gestion des produits** : Ajout, modification et suppression de produits
- **Gestion des commandes** : Visualisation de toutes les commandes passées

## Installation

```bash
npm install
```

## Démarrage

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

## Accès Administrateur

- **URL** : `/admin/login`
- **Email** : `guirogerard@gmail.com`
- **Mot de passe** : `Guiro@admin`

## Structure du Projet

- `app/page.tsx` - Page d'accueil avec catalogue
- `app/checkout/page.tsx` - Page de commande
- `app/admin/login/page.tsx` - Page de connexion admin
- `app/admin/dashboard/page.tsx` - Dashboard administrateur
- `app/components/` - Composants réutilisables (Navbar, Cart, ProductCard)
- `app/context/CartContext.tsx` - Contexte React pour le panier
- `app/data/products.ts` - Données initiales des produits

## Technologies

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS
- Lucide React (icônes)
