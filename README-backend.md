# Ticket Manager API

REST API para gestión de tickets de compra, desarrollada con Node.js, Express, PostgreSQL y Sequelize.

---

## Tecnologías

- Node.js v21+
- Express.js v4
- PostgreSQL v16
- Sequelize v6 (ORM)
- sequelize-cli para migraciones y seeders

---

## Requisitos previos

- Node.js v18 o superior
- PostgreSQL v14 o superior corriendo localmente

---

## Instalación y configuración

### 1. Clonar el repositorio

```bash
git clone <"https://github.com/MarioGalvez/ticket-manager-api">
cd ticket-manager-api
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Copia el archivo de ejemplo y edítalo con tus credenciales:

```bash
cp .env.example .env
```

Contenido del `.env`:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=tickets_db
DB_USER=postgres
DB_PASSWORD=tu_password
DB_DIALECT=postgres
```

### 4. Crear la base de datos

Conéctate a PostgreSQL y ejecuta:

```sql
CREATE DATABASE tickets_db;
```

### 5. Ejecutar migraciones

```bash
npm run db:migrate
```

Esto crea las siguientes tablas: `suppliers`, `lands`, `products`, `tickets`, `ticket_items`.

### 6. Ejecutar el seeder

```bash
npm run db:seed
```

## Iniciar el servidor

Desarrollo (con hot reload):

```bash
npm run dev
```

Producción:

```bash
npm start
```

El servidor corre en `http://localhost:3000`

