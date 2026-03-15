# Collège de Paris Supérieur Togo - Site Next.js 14

Site universitaire premium, dynamique et responsive, conçu pour conversion admission.

## Stack

- Next.js 14 (App Router)
- React + TypeScript
- TailwindCSS
- Framer Motion
- GSAP + ScrollTrigger (parallax)
- Swiper.js (témoignages + galerie)
- API Routes Next.js
- Nodemailer
- Validation Zod
- Sitemap + Robots + Open Graph

## Pages

- `/` Accueil immersive
- `/formations` Filtres dynamiques + cartes interactives
- `/admission` Timeline + formulaire validé + envoi API
- `/a-propos` Storytelling + valeurs
- `/contact` Carte Google Maps + infos + WhatsApp
- `/blog` Section blog dynamique

## Fonctionnalités premium incluses

- Navbar sticky animée
- Menu mobile fluide
- Loader animé
- Particules animées en background
- Parallax GSAP
- Scroll animations Framer Motion
- Compteurs animés
- Hover/tilt interactif cartes
- Dark mode toggle
- Bouton inscription flottant
- Newsletter animée
- Footer complet
- Transitions de pages fluides

## Installation

```bash
npm install
npm run dev
```

Application: `http://localhost:3000`

## Export statique (index.html)

Ce projet est configuré en export statique : `npm run build` génère un dossier `out/` prêt à déployer, avec `out/index.html`.

```bash
npm run build
```

Déployez le contenu de `out/` (Netlify, GitHub Pages, cPanel, etc.).

Note : en export statique, les routes `app/api/*` ne sont pas supportées. Le code serveur a été déplacé dans `server/api/*`.

## Build production (serveur)

```bash
npm run build
npm run start
```

## Variables d’environnement

Copiez `.env.example` vers `.env.local`.

```bash
cp .env.example .env.local
```

Pour les formulaires en site statique :
- Optionnel : configure `NEXT_PUBLIC_*_ENDPOINT` (Formspree/Netlify Forms/custom API).
- Sinon : fallback automatique vers WhatsApp via `NEXT_PUBLIC_WHATSAPP_NUMBER`.

## Images à intégrer

Déposez les photos dans `public/images` avec les noms listés dans `public/images/README.txt`.

## Déploiement Vercel

1. Pousser le repo sur GitHub.
2. Importer le projet sur Vercel.
3. Configurer les variables d’environnement SMTP.
4. Déployer.

## Notes performance

- Structure optimisée pour Lighthouse > 90 (selon contenu réel, images compressées, et variables prod).
- Utilisez des images WebP/AVIF compressées pour de meilleurs scores.
