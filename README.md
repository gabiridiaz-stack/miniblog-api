# MiniBlog API

API REST para gestionar **authors**, **posts** y **comments** (extra credit) de MiniBlog, el servicio de contenidos de DevSpark.
Construida con **Node.js + Express**, **PostgreSQL** (consultas SQL directas con `pg`), tests con **Jest + Supertest** y documentación **OpenAPI** (Swagger UI).

## Requisitos

- Node.js 18 o superior
- PostgreSQL 14 o superior (local) y una base creada, por ejemplo `miniblog`

## Ejecutar en local

```bash
# 1. Instalar dependencias
npm install

# 2. Crear la base (una vez)
createdb miniblog          # o crearla desde pgAdmin

# 3. Configurar variables de entorno
cp .env.example .env       # y editar DATABASE_URL con tu usuario/contraseña

# 4. Crear tablas y cargar datos de ejemplo (ATENCIÓN: borra y recrea las tablas)
npm run db:init
# Alternativa con psql:
# psql "$DATABASE_URL" -f scripts/setup.sql -f scripts/seed.sql

# 5. Levantar el servidor
npm start                  # o npm run dev para recarga automática
```

La API queda en `http://localhost:3000`.

### Variables de entorno

| Variable | Descripción | Ejemplo |
|---|---|---|
| `PORT` | Puerto del servidor (Railway lo define solo) | `3000` |
| `DATABASE_URL` | Cadena de conexión a PostgreSQL | `postgresql://postgres:password@localhost:5432/miniblog` |
| `PGSSL` | `true` si la base exige SSL | `false` |

> El archivo `.env` **no se sube** a GitHub (está en `.gitignore`). Solo se versiona `.env.example`.

## Estructura

```
documentacion/
  capturas/              # capturas de pantalla (Swagger, tests, deploy)
  LOG.md                 # bitácora de desarrollo
  uso-ia.md              # registro del uso de IA
scripts/
  setup.sql, seed.sql    # esquema y datos de ejemplo
  init-db.js             # ejecuta setup + seed (npm run db:init)
  generate-openapi.js    # genera openapi.json desde src/docs/openapi.yaml
src/
  config/                # variables de entorno
  controllers/           # lógica de cada endpoint
  db/                    # conexión centralizada a PostgreSQL (pool)
  docs/                  # fuente de la documentación OpenAPI (openapi.yaml)
  middlewares/           # validaciones y manejo global de errores
  routes/                # definición de rutas
  services/              # consultas SQL parametrizadas
  tests/                 # tests con Jest + Supertest
  utils/                 # HttpError y asyncHandler
  app.js                 # app Express (sin listen, para poder testearla)
server.js                # punto de entrada (app.listen)
openapi.json             # especificación OpenAPI generada
.env.example, .gitignore, package.json, README.md
```

## Endpoints

| Método | Ruta | Descripción |
|---|---|---|
| GET | `/authors` | Listar authors |
| GET | `/authors/:id` | Detalle de author |
| POST | `/authors` | Crear author (`name` y `email` obligatorios, `email` único, `bio`) |
| PUT | `/authors/:id` | Actualizar author |
| DELETE | `/authors/:id` | Eliminar author (cascada a sus posts y comments) |
| GET | `/posts` | Listar posts |
| GET | `/posts/:id` | Detalle de post |
| GET | `/posts/author/:authorId` | Posts de un author con el detalle del author |
| POST | `/posts` | Crear post (`title`, `content`, `author_id`, `published`) |
| PUT | `/posts/:id` | Actualizar post |
| DELETE | `/posts/:id` | Eliminar post (cascada a sus comments) |
| GET | `/posts/:id/comments` | Listar comentarios de un post (extra) |
| POST | `/posts/:id/comments` | Crear comentario (`content`, `author_id`) (extra) |

Códigos usados: `200`, `201`, `204`, `400` (validación, email duplicado, FK inexistente), `404` y `500`.

Ejemplo:

```bash
curl -X POST http://localhost:3000/authors \
  -H "Content-Type: application/json" \
  -d '{"name":"Gabriel","email":"gabriel@example.com","bio":"Estudiante"}'
```

## Tests

```bash
npm test
npm test -- --coverage
```

- `src/tests/api.test.js`: 31 pruebas de endpoints con Supertest y services simulados.
- `src/tests/services.test.js`: 19 pruebas de services con `pool.query` simulado.

Las pruebas cubren operaciones de authors, posts y comments, validaciones, errores HTTP y parámetros de consultas SQL. No requieren una base de datos real y no sustituyen las pruebas de integración con PostgreSQL.

### Resultados (3 de diciembre de 2026)

**50 de 50 tests aprobados; 2 suites aprobadas.**

| Métrica | Antes | Después |
|---|---:|---:|
| Statements | 70,53 % | 95,16 % |
| Branches | 49,50 % | 81,18 % |
| Functions | 50,00 % | 97,50 % |
| Lines | 72,52 % | 97,80 % |

[Evidencia de tests y cobertura](documentacion/capturas/cobertura-de-tests.png).

## Documentación OpenAPI

Con el servidor corriendo, abrí **http://localhost:3000/api-docs** (Swagger UI). La especificación está en `openapi.json` (raíz), generada desde `src/docs/openapi.yaml`. Si editás el YAML, regenerala con:

```bash
npm run docs:generate
```

## Deploy en Railway

1. Subí el repo a GitHub (sin `.env`).
2. En [railway.app](https://railway.app): **New Project → Deploy from GitHub repo** y elegí este repositorio.
3. En el mismo proyecto: **New → Database → Add PostgreSQL**.
4. En el servicio de la API, pestaña **Variables**, agregá:
   - `DATABASE_URL` = `${{Postgres.DATABASE_URL}}` (referencia a la **URL interna** de la base, accesible solo dentro de Railway)
   - `PGSSL` = `false`
   - `PORT` lo asigna Railway automáticamente.
5. Comando de inicio: `npm start` (Railway lo detecta desde `package.json`).
6. Crear tablas y seed en la base de Railway (solo para inicialización: este comando borra y recrea las tablas), desde tu máquina, usando la **URL pública** de la base (`DATABASE_PUBLIC_URL` en las variables del servicio Postgres):
   ```bash
   DATABASE_URL="<DATABASE_PUBLIC_URL>" PGSSL=true npm run db:init
   ```
   (En Windows PowerShell: `$env:DATABASE_URL="..."; $env:PGSSL="true"; npm run db:init`)
7. En el servicio de la API: **Settings → Networking → Generate Domain** para obtener la **URL pública**.

- **URL interna** (entre servicios de Railway): `postgres.railway.internal:5432`
- **URL pública de la API**: "https://miniblog-api-production-4e3f9dc2.up.railway.app" → docs en `/api-docs`

> URL pública desplegada: _https://miniblog-api-production-4e3f9dc2.up.railway.app_

## Verificación manual en producción

Pruebas realizadas el 3 de diciembre de 2026 desde Swagger UI en Railway, utilizando registros temporales y la base de datos de producción.

| Operación | Resultado observado |
|---|---|
| Crear author | 201 |
| Listar authors y consultar por ID | 200 |
| Actualizar author | 200 |
| Eliminar author temporal | 204 |
| Crear post | 201 |
| Listar posts y consultar por ID | 200 |
| Actualizar post | 200 |
| Listar posts por author | 200 |
| Crear comentario | 201 |
| Listar comentarios | 200 |
| Eliminar post temporal | 204 |
| Eliminar author inexistente | 404 |

Estas pruebas complementan los tests automatizados con mocks. No constituyen una suite automatizada de integración ni verifican todos los casos de error.

[Swagger UI en producción](https://miniblog-api-production-4e3f9dc2.up.railway.app/api-docs).

## Documentación adicional

- [`documentacion/LOG.md`](documentacion/LOG.md): bitácora de desarrollo.
- [`documentacion/uso-ia.md`](documentacion/uso-ia.md): registro del uso de IA (prompts y cómo influyeron).
- [`documentacion/capturas/`](documentacion/capturas): capturas de pantalla.
