# Nextwave Marine - Product Requirements Document

## Original Problem Statement
Build a multi-language nautical products and services website for "Nextwave Marine". The site should feature:
- Brand colors: Deep Blue (#003399) and Turquoise (#15BABD)
- Multi-language support: ES, EN, DE, IT
- Partner brand pages: Seakeeper, Dockmate, Opacmare
- Protected "Works/Portfolio" section (code: 6792)
- Exportable codebase for Hostinger VPS deployment (no Emergent branding)

## User Personas
- Primary: Potential nautical customers looking for marine equipment
- Secondary: Admin user managing portfolio works

## Core Requirements
1. Hero section with video background and CTA
2. Services section with Seakeeper and Dockmate highlights
3. "Quiénes Somos" (About Us) section
4. Contact section with form
5. Legal modals (Aviso Legal, Privacidad, Cookies)
6. Cookie consent banner
7. Individual brand pages (/seakeeper, /dockmate)
8. Prueba de Mar page with contact form
9. Works/Portfolio section with admin CRUD (code: 6792)

## Technical Stack
- Frontend: React, TailwindCSS, React Router DOM, Lucide React
- Backend: FastAPI, Motor (MongoDB async)
- Database: MongoDB

## What's Been Implemented

### Session - March 27, 2025
- [x] Lightened photo overlays on Seakeeper/Dockmate video thumbnails (bg-black/10)
- [x] Created clean export ZIP (`nextwavemarine_clean.zip`) for Hostinger deployment
  - Removed Emergent plugins
  - Added clean craco.config.js for production
  - Added README.md with deployment instructions
  - Created .env.example for backend

### Previous Sessions
- [x] Full multi-page SPA with React Router
- [x] Multi-language support (ES, EN, DE, IT)
- [x] Hero section with yacht background
- [x] Navigation with language selector
- [x] Services section with Seakeeper and Dockmate
- [x] "Otras Marcas" section with Opacmare
- [x] Individual brand pages (/seakeeper, /dockmate)
- [x] Prueba de Mar page with contact form
- [x] Works/Portfolio section with admin CRUD
- [x] Legal modals (Aviso Legal, Privacidad, Cookies)
- [x] Cookie consent banner
- [x] Footer with social links

## Backlog

### P0 - Critical
- None

### P1 - Important
- [ ] Refactor App.js (3200+ lines) into separate components:
  - Move translations to /src/locales/
  - Create /src/pages/ for page components
  - Create /src/components/ for reusable components

### P2 - Nice to Have
- [ ] Download CDN images and store locally in /public/images/
- [ ] Add loading states for image uploads
- [ ] Implement image optimization

## Key Files
- `/app/frontend/src/App.js` - Main monolithic component (needs refactoring)
- `/app/backend/server.py` - FastAPI backend
- `/app/nextwavemarine_clean.zip` - Clean export for Hostinger

## Admin Credentials
- Works/Portfolio access code: **6792**

## Deployment Notes
See README.md in the ZIP file for Hostinger deployment instructions.
