# Inventario Formotex

Proyecto en **Node.js + TypeScript + Express + Prisma + PostgreSQL** para gestionar usuarios y equipos de inventario.

## Requisitos

- Node.js 18+
- PostgreSQL 14+
- npm o yarn

## Instalación

1. Clonar el repositorio:
   ```bash
   git clone https://github.com/tuusuario/inventario-formotex.git
   cd inventario-formotex

2. Instalar dependencias:
   ```bash
   npm install

3. Configurar variables de entorno:
   Crear un archivo .env en la raíz con:

    DATABASE_URL="postgresql://postgres:TU_PASSWORD@localhost:5432/inventario_formotex"
    JWT_SECRET="un-secreto-largo-y-unico"
    PORT=3000   

4. Ejecutar migraciones de la base de datos:
   ```bash
   npx prisma migrate dev --name init

5. Generar el cliente de Prisma:
   ```bash
   npx prisma generate

6. Cargar datos iniciales (usuario admin):
   ```bash
   npm run seed

7. Levantar el servidor en modo desarrollo:
   ```bash
   npm run dev

La API estará disponible en:
http://localhost:3000

### Endpoints principales

POST /api/auth/login → login de usuarios

POST /api/auth/register → crear usuario (solo admin)

GET /api/equipment → listar equipos

POST /api/equipment → crear equipo (solo admin)

PATCH /api/equipment/:id/status → actualizar estado (admin o dueño)