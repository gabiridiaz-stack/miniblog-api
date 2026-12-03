# Bitácora de desarrollo – MiniBlog API

Registro del avance del proyecto (1, 2 y 3 de diciembre de 2026).

| Etapa | Qué se hizo | Estado | Observaciones |
|---|---|---|---|
| 1 | Setup inicial: estructura de carpetas, dependencias, `.env.example`, `.gitignore` | ☑ | Instalé Node.js y las dependencias con `npm install` (0 vulnerabilidades). |
| 2 | Scripts SQL (`scripts/setup.sql` y `scripts/seed.sql`) | ☑ | Creé la base `miniblog` desde pgAdmin y cargué tablas y datos con `npm run db:init`. |
| 3 | Endpoints con datos en memoria (opcional) | No aplica | No lo hice: pasé directo a la conexión con PostgreSQL. |
| 4 | Conexión a PostgreSQL con `pg` y consultas parametrizadas | ☑ | Verifiqué que `GET /authors` devuelve los datos de la base. |
| 5 | CRUD de authors con validaciones | ☑ | Probado en Swagger: 201 al crear, 400 con email repetido, 404 si no existe. |
| 6 | CRUD de posts con validaciones y `GET /posts/author/:authorId` | ☑ | Probado: 400 con `author_id` inexistente, 204/404 al borrar dos veces. |
| 7 | Middleware global de errores (400/404/500) | ☑ | Maneja los errores de Postgres `23505` (email duplicado) y `23503` (clave foránea). |
| 8 | Tests con Jest + Supertest (`npm test`) | ☑ | 50 tests pasando en 2 suites. Los tests de endpoints simulan los services y los de services simulan `pool.query`; no necesitan base de datos real. |
| 9 | Documentación OpenAPI + Swagger UI (`/api-docs`) | ☑ | La fuente es `src/docs/openapi.yaml` y `npm run docs:generate` genera `openapi.json`. Se corrigió la URL de producción y se regeneró el JSON. |
| 10 | Extra credit: comments (tabla, endpoints, cascada) | ☑ | Tabla `comments` con claves foráneas y `ON DELETE CASCADE`; endpoints en `/posts/:id/comments`. |
| 11 | Deploy en Railway | ☑ | API y PostgreSQL en Railway; tablas cargadas con `db:init` usando la URL pública de la base. |

## Problemas encontrados y cómo se resolvieron

- **`npm` bloqueado en PowerShell** ("la ejecución de scripts está deshabilitada"): lo resolví con `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned`.
- **`ENOENT ... package.json`:** al descomprimir el zip quedó una carpeta dentro de otra. Abrí la carpeta correcta en VS Code y `npm install` funcionó.
- **Dos versiones de PostgreSQL instaladas (17 y 19):** cada una usa un puerto distinto. La 19 usa el 5433, así que lo puse en `DATABASE_URL` del `.env`.
- **`psql` no reconocido:** no estaba en el PATH. No lo necesité porque creé la base desde pgAdmin y usé `npm run db:init`.
- **`ENOTFOUND postgres.railway.internal` al cargar la base de Railway:** usé la URL interna desde mi PC. Hay que usar la URL pública (`DATABASE_PUBLIC_URL`, con host `proxy.rlwy.net`) y `PGSSL=true`.
- **Error de PowerShell con `${{...}}`:** copié la plantilla de la variable en lugar de su valor. Copié la Connection URL ya resuelta y la pegué entre comillas simples.
- **Ids salteados en `authors`:** los `INSERT` fallidos (email repetido) consumen un número de la secuencia de Postgres. No es un error.

## Ampliación de pruebas — 3 de diciembre de 2026

- Se ampliaron los tests de endpoints de 16 a 31 y se incorporaron 19 tests de services con ayuda de ChatGPT.
- Ejecuté `npm test -- --coverage`: 50 tests aprobados, 2 suites aprobadas.
- La cobertura de statements pasó de 70,53 % a 95,16 %; la de branches de 49,50 % a 81,18 %; la de functions de 50 % a 97,50 %; y la de líneas de 72,52 % a 97,80 %.
- Los controladores alcanzaron 100 % en las cuatro métricas; los services alcanzaron 100 % de líneas, statements y funciones.
- Las pruebas usan mocks; se complementaron con las pruebas manuales en producción descritas a continuación.

## Verificación manual en Railway — 3 de diciembre de 2026

- Se probaron las 13 operaciones documentadas desde Swagger UI: creación, lectura, actualización y eliminación de authors y posts, listado de posts por author y creación y listado de comments.
- Se observaron respuestas 200, 201 y 204 según la operación, y 404 al intentar eliminar un author inexistente.
- Se utilizaron registros temporales para las pruebas. Los resultados complementan los tests con mocks, sin sustituir una suite automatizada de integración.
- No se verificaron aquí todos los casos de error ni la eliminación en cascada de forma independiente.

## Capturas

Las capturas (Swagger UI, tests pasando, pruebas de endpoints y deploy en Railway) están en [`capturas/`](./capturas).

- [Resultado actualizado de tests y cobertura](./capturas/cobertura-de-tests.png).
