# AIRA — site vitrine (React)

Intégration de la maquette Figma « AIRA, wireframes (brouillon) », section 01 · Site vitrine, version mobile.

## Lancer
    npm install
    npm run dev        # http://localhost:5173
    npm run build      # sortie dans dist/

Pour un hébergement statique sans réécriture d'URL : `VITE_HASH_ROUTER=1 npm run build`.

## Pages
/ · /offres · /travaux · /travaux/sites · /travaux/applications · /travaux/{jang-ia,ker,natt,ndawal,wer,yoon} · /a-propos
Les liens vers le devis, l'audit, WhatsApp et la connexion mènent à une page « bientôt ».

## Structure
src/components (Header, Footer, MenuOverlay, Accordéon, Détail centré, Démonstration) · src/pages · src/styles/tokens.css (variables Figma) · src/assets
