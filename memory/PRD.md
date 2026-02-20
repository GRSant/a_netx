# PXS Comunicación - Web Marketing Agency

## Original Problem Statement
Crear una página web para PXS Comunicación, empresa de marketing en Baleares desde 1992 basada en servicios de comunicación y marketing:
- Diseño y desarrollo web
- Marketing online
- Diseño gráfico
- Artes gráficas
- Rotulación
- Merchandising
- Uniformidad
- Catálogos

## Architecture
- **Frontend**: React + Tailwind CSS + React Router DOM
- **Backend**: FastAPI + MongoDB (Motor async driver)
- **Styling**: Custom CSS with Bebas Neue & system fonts
- **Colors**: Orange (#FF6600) + Gray on white backgrounds

## User Personas
- Empresas y comercios de Baleares buscando servicios de marketing
- Emprendedores necesitando branding e identidad visual
- Negocios establecidos buscando presencia digital

## Core Requirements
- [x] Hero fullscreen con eslogan "Ideas que hacen crecer las empresas"
- [x] Sección Quiénes Somos con estadísticas
- [x] Sección Qué Hacemos (8 servicios con páginas individuales)
- [x] Sistema de Portfolio con admin protegido por código
- [x] Formulario de contacto funcional
- [x] Footer profesional con logo blanco visible
- [x] Botón WhatsApp flotante
- [x] Diseño responsive
- [x] Páginas legales (Aviso Legal, Privacidad, Cookies, Términos)
- [x] Sección Catálogos con admin para gestionar enlaces

## What's Been Implemented

### Feb 20, 2026 - Catálogos Feature
1. Nueva tarjeta de servicio "Catálogos" en la página principal
2. Página `/catalogos` con tres categorías: TEXTIL, FLAG/BANNERS, MERCHANDISING
3. Sistema admin (código 2852) para gestionar URLs de catálogos
4. Backend CRUD: GET /api/catalogs, PUT /api/catalogs/{category}
5. Footer actualizado con enlace a Catálogos
6. Tests completos en /app/backend/tests/test_catalogs.py

### Previous Implementation
- Single-page website completa con todas las secciones
- Navegación con smooth scroll y multi-page routing
- Hero section con background image y CTAs
- Sección "Quiénes Somos" con estadísticas
- Sección servicios con 8 tarjetas interactivas
- Páginas individuales para cada servicio con portfolio
- Sistema CRUD de portfolio con subida de imágenes
- Sección testimonios con slider
- Formulario de contacto conectado al backend
- Footer de 4 columnas con logo blanco visible

## Key API Endpoints
- `POST /api/contact` - Submit contact form
- `GET /api/services` - List services
- `GET /api/portfolio-works/{service_id}` - Get portfolio for service
- `POST /api/portfolio-works` - Create portfolio item
- `PUT /api/portfolio-works/{work_id}` - Update portfolio item
- `DELETE /api/portfolio-works/{work_id}` - Delete portfolio item
- `POST /api/upload-image` - Upload image (base64)
- `GET /api/catalogs` - Get all catalog links
- `PUT /api/catalogs/{category}` - Update/create catalog link

## Database Schema
- **contact_messages**: name, email, phone, message, created_at, read
- **portfolio_works**: id, service_id, title, description, images[], created_at
- **catalog_links**: id, category, url, created_at

## Admin Credentials
- **Admin Code**: 2852 (used for portfolio and catalog management)

## Prioritized Backlog
### P0 (Crítico) - Completado
- [x] Estructura básica del sitio
- [x] Formulario de contacto funcional
- [x] Sistema de portfolio con admin
- [x] Sección de catálogos

### P1 (Alta)
- [ ] SEO optimization (meta tags, sitemap)
- [ ] Email notifications for contact form
- [ ] Google Analytics integration

### P2 (Media)
- [ ] Blog section
- [ ] Cookie consent banner
- [ ] Multi-language support (ES/EN)

## Test Files
- /app/backend/tests/test_catalogs.py
- /app/test_reports/iteration_2.json

## Next Tasks
1. Implementar envío de emails cuando se reciba un mensaje de contacto
2. Añadir SEO básico (meta tags, sitemap.xml)
3. Integrar Google Analytics
