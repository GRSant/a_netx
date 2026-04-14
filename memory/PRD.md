# NETX - NextWave Marine Website

## Original Problem Statement
Create a new website called NETX based on a cloned GitHub repo template (`https://github.com/GRSant/a_netx`). The goal is to rebrand and modify the template for NextWave Marine, including team member updates, video player integrations, vCard generation, translations with professional nautical terminology, and bug fixing.

## Architecture
- **Frontend**: React + TailwindCSS (monolithic App.js ~4,480 lines)
- **Backend**: FastAPI + MongoDB
- **i18n**: Custom React Context (`LanguageContext`) with 4 languages: ES, EN, DE, IT
- **Key File**: `/app/frontend/src/App.js` contains ALL components, pages, routing, and translation dictionaries

## What's Been Implemented

### Core Features (DONE)
- Cloned template repository and initialized backend/frontend
- Replaced hero images and adjusted transparency overlay
- Replaced team photos (Jaime, Miriam, Markus) with B&W to color hover effect
- Updated team bios, roles, corrected Markus's name across all languages
- Hidden "Made with Emergent" watermark using CSS and dynamic script
- Updated footer with new emails, location, removed specific phone numbers, added country flags
- Connected team cards to contact forms with auto-selected recipients via `?to=` parameter
- Replaced external Vimeo/YouTube with internal Modal playing uploaded `.mp4` videos for Dockmate and Seakeeper
- Created responsive `/jaime` vCard page with `.vcf` download
- Improved translations across EN, DE, IT using professional nautical terminology
- Added language selector to internal pages (Seakeeper, Dockmate, etc.)

### Bug Fixes (DONE - Feb 2026)
- Fixed hardcoded Spanish strings on DockmatePage that weren't translating:
  - "Descubre por que Dockmate revoluciona..." subtitle
  - "Ver video" button text
  - "Contactar" button text
- Fixed hardcoded "Visitar Seakeeper" on SeakeeperPage
- Added translation keys: `advantagesSubtitle`, `watchVideo`, `contactButton` to all 4 language dictionaries

## Prioritized Backlog

### P1 - Next Tasks
- Create vCard pages for Miriam (`/miriam`) and Markus (`/markus`) - pending user confirmation

### P2 - Refactoring
- Split monolithic `App.js` (4,480+ lines) into separate files:
  - `locales/` for translation dictionaries
  - `pages/` for page components
  - `components/` for shared components
  
### P3 - Future/Nice-to-have
- Additional internal pages if requested
- SEO optimization
- Performance optimization (lazy loading, code splitting)

## Key Files
- `/app/frontend/src/App.js` - Main monolithic file with all components and translations
- `/app/frontend/public/index.html` - Modified to hide Emergent watermark
- `/app/frontend/src/index.css` - CSS rules to hide watermark classes

## Critical Notes
- **Monolithic Frontend**: All code in App.js. Use precise `view_file` ranges and careful `search_replace`
- **Translations**: Hardcoded in `translations` object in App.js. ALL 4 languages must be updated together
- **Watermark**: Must remain hidden (CSS/Scripts). Do not remove hiding code
