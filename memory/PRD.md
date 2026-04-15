# NETX - NextWave Marine Website

## Original Problem Statement
Create a new website called NETX for NextWave Marine with multilingual support, team vCards, video integrations, and professional SEO.

## Architecture
- **Frontend**: React + TailwindCSS + react-helmet-async (SEO)
- **Backend**: FastAPI + MongoDB
- **i18n**: Custom LanguageContext (ES, EN, DE, IT)
- **SEO**: Dynamic meta tags, JSON-LD, hreflang, sitemap.xml

## Implemented Features
- Full website: hero, team, footer, contact forms, cookie banner
- Team photos B&W→color hover, vCards (/jaime, /miriam, /markus)
- Video modals (.mp4) for Dockmate and Seakeeper
- 4-language translations with nautical terminology
- Emergent watermark hidden

### SEO (Feb 2026)
- Dynamic meta tags per page/language (react-helmet-async)
- Open Graph + Twitter Cards
- Hreflang tags (ES/EN/DE/IT + x-default)
- JSON-LD: Organization, LocalBusiness, WebSite, BreadcrumbList
- sitemap.xml with multilingual alternate links (/api/sitemap.xml)
- robots.txt, manifest.json
- Geo meta tags (Mallorca coordinates)
- Semantic noscript fallback content

## Key Files
- `/app/frontend/src/App.js` - Main app (~4,725 lines)
- `/app/frontend/src/components/SEOHead.jsx` - Dynamic SEO component
- `/app/frontend/public/index.html` - Base SEO + structured data
- `/app/frontend/public/robots.txt`
- `/app/frontend/public/manifest.json`
- `/app/backend/server.py` - Backend + /api/sitemap.xml endpoint

## Team Contacts
- Jaime: +34 600 95 67 92, jaime@nextwave-marine.com
- Miriam: +34 605 77 95 46, miriam@nextwave-marine.com
- Markus: +34 652 53 14 80, markus@nextwave-marine.com
- Office: +34 625 03 42 34

## Backlog
- P2: Refactor App.js into modules
- P3: Performance optimization
