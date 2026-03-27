# Nextwave Marine - Guía de Despliegue en Hostinger

## Estructura del Proyecto

```
nextwavemarine_clean/
├── frontend/           # React SPA
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
└── backend/            # FastAPI API
    ├── server.py
    └── requirements.txt
```

---

## 1. Requisitos

- **Node.js** >= 18.x
- **Python** >= 3.10
- **MongoDB** (local o Atlas)
- **Nginx** (opcional, como reverse proxy)

---

## 2. Configuración del Backend

### 2.1 Crear entorno virtual

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

### 2.2 Configurar variables de entorno

Crear archivo `.env` en `/backend/`:

```env
MONGO_URL=mongodb://localhost:27017
DB_NAME=nextwavemarine
CORS_ORIGINS=*
EMERGENT_LLM_KEY=tu_clave_emergent_aquí
```

**IMPORTANTE:** La `EMERGENT_LLM_KEY` es necesaria para la traducción automática de los trabajos del portfolio. Obtén tu clave en [Emergent Platform](https://platform.emergentagent.com).

### 2.3 Ejecutar servidor

```bash
uvicorn server:app --host 0.0.0.0 --port 8001
```

---

## 3. Configuración del Frontend

### 3.1 Instalar dependencias

```bash
cd frontend
npm install
```

### 3.2 Configurar variables de entorno

Crear archivo `.env` en `/frontend/`:

```env
REACT_APP_BACKEND_URL=https://tu-dominio.com
```

### 3.3 Build para producción

```bash
npm run build
```

Los archivos estáticos se generarán en `/frontend/build/`.

---

## 4. Configuración de Nginx (Recomendado)

```nginx
server {
    listen 80;
    server_name tu-dominio.com;

    # Frontend (archivos estáticos)
    location / {
        root /var/www/nextwavemarine/frontend/build;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://127.0.0.1:8001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # Uploads (imágenes del portfolio)
    location /uploads {
        alias /var/www/nextwavemarine/backend/uploads;
    }
}
```

---

## 5. Systemd Service para el Backend

Crear `/etc/systemd/system/nextwavemarine.service`:

```ini
[Unit]
Description=Nextwave Marine API
After=network.target

[Service]
User=www-data
WorkingDirectory=/var/www/nextwavemarine/backend
Environment="PATH=/var/www/nextwavemarine/backend/venv/bin"
ExecStart=/var/www/nextwavemarine/backend/venv/bin/uvicorn server:app --host 127.0.0.1 --port 8001
Restart=always

[Install]
WantedBy=multi-user.target
```

```bash
sudo systemctl enable nextwavemarine
sudo systemctl start nextwavemarine
```

---

## 6. Credenciales de Administrador

- **Código de acceso para Portfolio/Trabajos:** `6792`
- **Email admin:** `web@mextwave-marine.com`
- **Password admin:** `26NWM-@`

---

## 7. Funcionalidades

- **Multi-idioma:** ES, EN, DE, IT
- **Portfolio con CRUD:** Administrado con código de acceso
- **Traducción automática:** Los trabajos nuevos se traducen automáticamente a los 4 idiomas usando OpenAI (requiere EMERGENT_LLM_KEY)
- **Páginas de marca:** Seakeeper, Dockmate, Opacmare
- **Formulario de contacto**
- **Banner de cookies GDPR**

---

## Soporte

Para soporte técnico, contacta con el desarrollador.
