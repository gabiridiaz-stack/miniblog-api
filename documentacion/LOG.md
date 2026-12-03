# Bitácora de desarrollo – MiniBlog API

Registro del avance del proyecto. Completar fechas y observaciones reales.

| Etapa | Qué se hizo | Estado | Observaciones |
|---|---|---|---|
| 1 | Setup inicial: estructura de carpetas, dependencias, `.env.example`, `.gitignore` | ☐ | |
| 2 | Scripts SQL (`scripts/setup.sql` y `scripts/seed.sql`) probados directamente en PostgreSQL | ☐ | |
| 3 | Endpoints con datos en memoria (opcional) | ☐ | |
| 4 | Conexión a PostgreSQL con `pg` y consultas parametrizadas | ☐ | |
| 5 | CRUD de authors con validaciones | ☐ | |
| 6 | CRUD de posts con validaciones y `GET /posts/author/:authorId` | ☐ | |
| 7 | Middleware global de errores (400/404/500) | ☐ | |
| 8 | Tests con Jest + Supertest (`npm test`) | ☐ | |
| 9 | Documentación OpenAPI + Swagger UI (`/api-docs`) | ☐ | |
| 10 | Extra credit: comments (tabla, endpoints, cascada) | ☐ | |
| 11 | Deploy en Railway (variables de entorno, `db:init` en la base de Railway) | ☐ | |

## Problemas encontrados y cómo se resolvieron

- _(ejemplo)_ Error `23505` al crear un author con email repetido → se captura en el middleware de errores y se responde 400.

## Capturas

Las capturas (Swagger UI, tests pasando, Postman/Thunder Client, deploy en Railway) están en [`capturas/`](./capturas).
