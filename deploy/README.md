# NextWave Marine - Guía de Despliegue
## www.nextwave-marine.com

---

## Estructura del Paquete

```
deploy/
├── backend/
│   ├── server.py          # Servidor FastAPI (backend + sirve el frontend)
│   ├── requirements.txt   # Dependencias Python
│   ├── .env               # Variables de entorno (EDITAR)
│   └── frontend/          # Archivos estáticos del frontend (React build)
│       ├── index.html
│       ├── static/
│       ├── robots.txt
│       ├── manifest.json
│       └── seakeeper_video.mp4
├── database/
│   └── db_export.json     # Datos exportados de MongoDB
├── docker-compose.yml     # Despliegue con Docker (opción más fácil)
├── Dockerfile
├── import_db.sh           # Script para importar datos
└── start.sh               # Script para iniciar el servidor
```

---

## OPCIÓN 1: Hostinger VPS con Docker (RECOMENDADO)

### 1. Contratar VPS en Hostinger
- Plan mínimo: **VPS KVM 1** (1 vCPU, 4GB RAM) 
- Sistema operativo: **Ubuntu 22.04**

### 2. Conectar por SSH
```bash
ssh root@tu-ip-del-vps
```

### 3. Instalar Docker
```bash
curl -fsSL https://get.docker.com | sh
apt-get install -y docker-compose
```

### 4. Subir archivos al servidor
Desde tu ordenador local:
```bash
scp -r deploy/ root@tu-ip-del-vps:/root/nextwave/
```

### 5. Configurar variables de entorno
```bash
cd /root/nextwave
nano docker-compose.yml
# Cambia JWT_SECRET por una clave aleatoria segura
# Cambia ADMIN_PASSWORD si quieres
```

### 6. Iniciar la aplicación
```bash
cd /root/nextwave
docker-compose up -d
```

### 7. Importar datos de la base de datos
```bash
# Entrar al contenedor de MongoDB
docker exec -it netx-mongodb mongoimport \
  --db netx_production \
  --collection services \
  --file /tmp/services.json \
  --drop

# O copiar y ejecutar manualmente:
docker cp database/db_export.json netx-mongodb:/tmp/
docker exec -it netx-mongodb bash
# Dentro del contenedor, usar mongoimport
```

### 8. Configurar dominio en Hostinger
1. Ve a **Hostinger Panel > DNS Zone**
2. Crea un registro **A** apuntando a la IP de tu VPS:
   - `@` → IP del VPS
   - `www` → IP del VPS

### 9. Instalar SSL (HTTPS)
```bash
apt-get install -y certbot
certbot certonly --standalone -d nextwave-marine.com -d www.nextwave-marine.com
```

### 10. Configurar Nginx como proxy
```bash
apt-get install -y nginx

cat > /etc/nginx/sites-available/nextwave << 'NGINX'
server {
    listen 80;
    server_name nextwave-marine.com www.nextwave-marine.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    server_name nextwave-marine.com www.nextwave-marine.com;

    ssl_certificate /etc/letsencrypt/live/nextwave-marine.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/nextwave-marine.com/privkey.pem;

    client_max_body_size 10M;

    location / {
        proxy_pass http://localhost:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
NGINX

ln -sf /etc/nginx/sites-available/nextwave /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl restart nginx
```

---

## OPCIÓN 2: Hostinger VPS sin Docker

### 1. Instalar dependencias
```bash
apt-get update
apt-get install -y python3 python3-pip python3-venv nginx certbot

# Instalar MongoDB
curl -fsSL https://www.mongodb.org/static/pgp/server-7.0.asc | apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | tee /etc/apt/sources.list.d/mongodb-org-7.0.list
apt-get update && apt-get install -y mongodb-org
systemctl start mongod && systemctl enable mongod
```

### 2. Subir archivos
```bash
scp -r deploy/ root@tu-ip:/root/nextwave/
```

### 3. Instalar dependencias Python
```bash
cd /root/nextwave
pip3 install -r backend/requirements.txt
```

### 4. Configurar .env
```bash
nano backend/.env
# Editar JWT_SECRET, ADMIN_PASSWORD, etc.
```

### 5. Importar base de datos
```bash
bash import_db.sh
```

### 6. Crear servicio systemd
```bash
cat > /etc/systemd/system/nextwave.service << 'SERVICE'
[Unit]
Description=NextWave Marine
After=network.target mongod.service

[Service]
Type=simple
User=root
WorkingDirectory=/root/nextwave/backend
ExecStart=/usr/bin/python3 -m uvicorn server:app --host 0.0.0.0 --port 8000
Restart=always
RestartSec=3
Environment=PATH=/usr/local/bin:/usr/bin

[Install]
WantedBy=multi-user.target
SERVICE

systemctl daemon-reload
systemctl start nextwave
systemctl enable nextwave
```

### 7. Configurar Nginx + SSL
(Mismo paso que en Opción 1, pasos 8-10)

---

## Verificación

Una vez desplegado, verificar:
- https://www.nextwave-marine.com → Página principal
- https://www.nextwave-marine.com/seakeeper → Página Seakeeper
- https://www.nextwave-marine.com/dockmate → Página Dockmate
- https://www.nextwave-marine.com/jaime → vCard Jaime
- https://www.nextwave-marine.com/miriam → vCard Miriam
- https://www.nextwave-marine.com/markus → vCard Markus
- https://www.nextwave-marine.com/otros-servicios → Servicios
- https://www.nextwave-marine.com/api/sitemap.xml → Sitemap SEO

## Datos de acceso admin
- Código CRUD trabajos/servicios: **6792**
- Email admin: admin@netx.com
- Password admin: NETX-Admin-2024

## Base de datos
- MongoDB: `netx_production`
- Colecciones: `services`, `works`, `contact_messages`

## Soporte
Si necesitas ayuda con el despliegue, contacta con tu proveedor de hosting o un administrador de sistemas.
