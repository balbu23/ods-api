# API de los ODS (Objetivos de Desarrollo Sostenible)

API REST construida con **Node.js + Express** siguiendo **arquitectura hexagonal
(puertos y adaptadores)**, y **PostgreSQL** como base de datos.

## 1. Estructura del proyecto (arquitectura hexagonal)

```
src/
  domain/                     -> Núcleo del negocio (no depende de nada externo)
    entities/                 -> Ods, Meta, Indicador, Pais, Seguimiento
    ports/                    -> Interfaces (contratos) que debe cumplir la infraestructura
  application/
    services/                 -> Casos de uso (reglas de negocio, validaciones)
  infrastructure/
    database/pool.js          -> Conexión a Postgres (pg Pool)
    repositories/              -> Adaptadores: implementan los puertos usando SQL
    http/
      controllers/            -> Adaptadores de entrada: reciben req/res de Express
      routes/                 -> Definición de endpoints
      app.js                  -> Configuración de Express (middlewares, rutas, errores)
  server.js                   -> Composition root: arma todas las dependencias
```

La idea clave de la arquitectura hexagonal: el `domain` y el `application` **no
importan nada de Express ni de pg directamente** (solo interfaces). Toda la
implementación concreta vive en `infrastructure`. Si mañana cambias Postgres
por MySQL o Express por Fastify, solo tocas `infrastructure`.

## 2. Levantar todo con Docker (recomendado para el equipo)

Esto levanta 3 contenedores: **Postgres**, **pgAdmin** (web) y la **API**.

```bash
docker compose up -d --build
```

- API: `http://localhost:3000/api/...`
- Salud: `http://localhost:3000/health`
- pgAdmin web (incluido en Docker): `http://localhost:5050`
  - Usuario: `admin@admin.com`
  - Password: `admin`
- Postgres queda expuesto en tu máquina en el puerto **5432**, así que
  también puedes conectarte con **tu pgAdmin de escritorio** normal (no
  hace falta usar el pgAdmin web si ya tienes el de escritorio instalado):
  - Host: `localhost`
  - Puerto: `5432`
  - Usuario: `postgres`
  - Password: `postgres`
  - Base de datos de mantenimiento: `ods_db`

El script `database.sql` se ejecuta **automáticamente** la primera vez que
se crea el contenedor de Postgres (crea las tablas, FKs y datos de ejemplo).
Si ya lo habías levantado antes sin este script y quieres que se vuelva a
ejecutar desde cero:

```bash
docker compose down -v   # borra también el volumen de datos
docker compose up -d --build
```

Para ver logs de la API en vivo:

```bash
docker compose logs -f api
```

Para bajar todo:

```bash
docker compose down
```

## 3. Instalación sin Docker (local)

```bash
npm install
```

Dependencias usadas:

```bash
npm install express pg dotenv cors helmet morgan
npm install --save-dev nodemon
```

## 3. Configuración

1. Copia `.env.example` a `.env` y ajusta tus credenciales de PostgreSQL:

```bash
cp .env.example .env
```

2. En **pgAdmin**, crea una base de datos llamada `ods_db` (o el nombre que
   pongas en `.env`).
3. Abre el **Query Tool** de pgAdmin sobre `ods_db` y ejecuta todo el
   contenido del archivo `database.sql` (crea las 5 tablas con sus foreign
   keys y algunos datos de ejemplo).

## 4. Ejecutar el servidor

```bash
npm run dev   # con nodemon (recarga automática)
# o
npm start
```

Por defecto corre en `http://localhost:3000`.

## 5. Endpoints disponibles

Todos bajo el prefijo `/api`.

### ODS
- `GET    /api/ods`
- `GET    /api/ods/:id`
- `POST   /api/ods`        body: `{ "numero": 4, "nombre": "...", "descripcion": "...", "color": "#..." }`
- `PUT    /api/ods/:id`
- `DELETE /api/ods/:id`

### Metas (FK a ods)
- `GET    /api/metas`            (opcional `?odsId=1`)
- `GET    /api/metas/:id`
- `POST   /api/metas`      body: `{ "odsId": 1, "codigo": "1.1", "descripcion": "..." }`
- `PUT    /api/metas/:id`
- `DELETE /api/metas/:id`

### Indicadores (FK a metas)
- `GET    /api/indicadores`       (opcional `?metaId=1`)
- `GET    /api/indicadores/:id`
- `POST   /api/indicadores` body: `{ "metaId": 1, "codigo": "1.1.1", "descripcion": "...", "unidadMedida": "%" }`
- `PUT    /api/indicadores/:id`
- `DELETE /api/indicadores/:id`

### Países
- `GET    /api/paises`
- `GET    /api/paises/:id`
- `POST   /api/paises`      body: `{ "nombre": "México", "codigoIso": "MEX" }`
- `PUT    /api/paises/:id`
- `DELETE /api/paises/:id`

### Seguimientos (FK a indicadores y paises)
- `GET    /api/seguimientos`      (opcional `?indicadorId=1&paisId=1`)
- `GET    /api/seguimientos/:id`
- `POST   /api/seguimientos` body: `{ "indicadorId": 1, "paisId": 1, "anio": 2024, "valor": 35.5, "fuente": "INEGI" }`
- `PUT    /api/seguimientos/:id`
- `DELETE /api/seguimientos/:id`

### Salud
- `GET /health`

## 6. Modelo relacional

```
ods (1) ----< metas (N) ----< indicadores (N) ----< seguimientos (N) >---- (1) paises
```

Todas las relaciones tienen `ON DELETE CASCADE`, así que si borras un ODS se
borran en cascada sus metas, indicadores y seguimientos asociados.
