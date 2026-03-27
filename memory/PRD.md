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
10. Team page (/equipo)

## Technical Stack
- Frontend: React, TailwindCSS, React Router DOM, Lucide React
- Backend: FastAPI, Motor (MongoDB async), OpenAI (via emergentintegrations)
- Database: MongoDB

## What's Been Implemented

### Session - March 27, 2025 (Latest)
- [x] Fixed "Volver al inicio" link not working on brand pages
  - Root cause: Cookie banner overlay was blocking all click events
  - Fixed by removing full-screen overlay from cookie banner
  - Added z-index and pointer-events fixes to hero sections
- [x] Regenerated `nextwavemarine_clean.zip` for Hostinger deployment
  - Updated with latest code (OpenAI integration, Team page, etc.)
  - Added deploy_readme.md with complete deployment instructions
  - Added backend_env_example.txt with EMERGENT_LLM_KEY requirement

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
- [x] OpenAI auto-translation for portfolio items (4 languages)
- [x] Team page (/equipo) with Jaime and Miriam profiles
- [x] Legal modals (Aviso Legal, Privacidad, Cookies)
- [x] Cookie consent banner (GDPR compliant)
- [x] Footer with social links
- [x] WhatsApp floating button

## Backlog

### P0 - Critical
- None

### P1 - Important
- [ ] Refactor App.js (~4000 lines) into separate components:
  - Move translations to /src/locales/
  - Create /src/pages/ for page components
  - Create /src/components/ for reusable components

### P2 - Nice to Have
- [ ] Complete Team page (waiting for: Miriam's photo, 3rd member's data)
- [ ] Download CDN images and store locally in /public/images/
- [ ] Add loading states for image uploads
- [ ] Implement image optimization

## Key Files
- `/app/frontend/src/App.js` - Main monolithic component (needs refactoring)
- `/app/backend/server.py` - FastAPI backend with OpenAI integration
- `/app/nextwavemarine_clean.zip` - Clean export for Hostinger (UPDATED Mar 27, 2025)

## Admin Credentials
- Works/Portfolio access code: **6792**
- Admin email: `web@mextwave-marine.com`
- Admin password: `26NWM-@`

## Environment Variables Required

### Backend (.env)
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=nextwavemarine
CORS_ORIGINS=*
EMERGENT_LLM_KEY=your_key_here
```

### Frontend (.env)
```
REACT_APP_BACKEND_URL=https://your-domain.com
```

## Deployment Notes
See `deploy_readme.md` in the ZIP file for Hostinger deployment instructions.
