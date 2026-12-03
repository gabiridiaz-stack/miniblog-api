# Registro del uso de IA

Herramientas utilizadas: **Claude** (según el registro original) y **ChatGPT (OpenAI)**.

## Prompts utilizados y cómo influyeron

| # | Prompt (resumen) | Cómo influyó en el desarrollo | Qué revisé / hice yo |
|---|---|---|---|
| 1 | Compartí la consigna del proyecto y pedí que me explicara qué era obligatorio, qué era opcional y cómo organizar el trabajo. | Recibí una explicación de los requisitos de la API REST, un plan de trabajo estimado para cinco horas y la relación entre `authors` y `posts`. | Revisé la planificación y la utilicé como guía para organizar las tareas del proyecto. |
| 2 | Pedí el script SQL para crear las tablas `authors` y `posts`, sus claves foráneas e índices, además de consultas de prueba y datos iniciales. | Obtuve ejemplos de creación de tablas, explicación de `SERIAL`, `UNIQUE`, claves foráneas e índices, diferencias entre `ON DELETE CASCADE` y `ON DELETE SET NULL`, y consultas SQL para probar la base. | Revisé las consultas y las explicaciones para comprender cómo se relacionan las tablas y cómo comprobar su funcionamiento. |
| 3 | Consulté cómo organizar las carpetas de una API Express y cómo configurar `dotenv` y la conexión a PostgreSQL con `pg`. | Recibí una propuesta de estructura separada en rutas, controladores, servicios, middlewares y configuración, además de ejemplos para proteger las variables de entorno y reutilizar conexiones mediante `Pool`. | Revisé la estructura propuesta y la configuración para entender la responsabilidad de cada parte. |
| 4 | Pedí ejemplos de CRUD para `authors`, consultas SQL parametrizadas, códigos HTTP y explicación del orden de las rutas. | Obtuve ejemplos de operaciones CRUD, una explicación de las consultas parametrizadas con `$1` y una referencia de los códigos HTTP. También se aclaró cuándo el orden de las rutas puede generar conflictos en Express. | Revisé los ejemplos y las aclaraciones para comprender cómo responder a las solicitudes y evitar errores en las rutas y consultas. |
| 5 | Consulté cómo validar los datos de entrada, manejar emails duplicados y centralizar los errores en Express. | Recibí un ejemplo de middleware de validación, la explicación del código `23505` de PostgreSQL y un ejemplo de middleware global de errores. | Revisé la lógica de validación y manejo de errores para identificar cómo responder ante datos incorrectos o duplicados. |
| 6 | Pedí ejemplos de tests con Jest y Supertest y consulté la diferencia entre usar mocks y una base de datos real. | Recibí un ejemplo de test para un endpoint y una explicación de las ventajas y limitaciones de los mocks y de las pruebas contra una base real. También entendí por qué conviene separar `app.js` de `server.js`. | Revisé los ejemplos y las explicaciones para comprender qué comprueba cada tipo de test. |
| 7 | Consulté cómo documentar los endpoints con OpenAPI y cómo mostrar Swagger UI desde Express. | Obtuve una explicación de la estructura de `openapi.yaml`, un ejemplo de configuración de Swagger UI y sugerencias para completar la documentación de respuestas y errores. | Revisé la estructura y las recomendaciones para identificar qué información debe quedar documentada. |
| 8 | Pedí ayuda con los commits, la publicación en GitHub y la protección del archivo `.env`. | Recibí ejemplos de mensajes de commit, comandos para comprobar si `.env` está siendo ignorado y explicaciones de los comandos principales de Git. También se indicó que, si se publican credenciales, deben cambiarse. | Revisé los comandos y las recomendaciones para gestionar los cambios y evitar publicar información sensible. |
| 9 | Consulté cómo desplegar la API con PostgreSQL en Railway y cómo resolver errores de producción. | Recibí una guía de despliegue, una explicación de la diferencia entre las URLs interna y pública de PostgreSQL y una lista de puntos para revisar ante errores. | Revisé los pasos y las variables de entorno necesarias para comprender la configuración del despliegue. |
| 10 | Pedí ayuda para organizar el README y revisar si las instrucciones eran suficientes para otra persona. | Recibí una lista de los contenidos que debe incluir el README y observaciones sobre la creación de la base de datos desde Windows, el uso de pgAdmin y el puerto de PostgreSQL. | Revisé las recomendaciones para mejorar las instrucciones de instalación y ejecución del proyecto. |
| 11 | Pedí revisar el repositorio según la consigna y corregir las URLs de OpenAPI. | ChatGPT señaló diferencias entre las URLs y explicó cómo regenerar el JSON. | Ejecuté `npm run docs:generate` y confirmé que se generó correctamente. |
| 12 | Compartí el resultado de Jest con cobertura y los siete archivos de código solicitados. | ChatGPT analizó la cobertura y preparó una versión ampliada de `api.test.js` y un nuevo `services.test.js`. | Incorporé ambos archivos y ejecuté `npm test -- --coverage`: 50 pruebas aprobadas y 97,80 % de cobertura de líneas. |
| 13 | Consulté cómo subir los cambios y qué significaba la advertencia LF/CRLF. | ChatGPT explicó los comandos de Git y el significado de los saltos de línea. | Ejecuté comandos de Git y compartí el estado del repositorio. |
| 14 | Compartí README, LOG y registro de IA para actualizarlos. | ChatGPT preparó los cambios de documentación y reformateó esta tabla. | Compartí los archivos originales y los resultados de las pruebas para fundamentar los cambios. |

| 15 | Compartí capturas de las pruebas manuales en Swagger sobre Railway y consulté cómo continuar. | ChatGPT ayudó a interpretar los códigos HTTP y propuso comprobaciones finales y ajustes de documentación. | Ejecuté las solicitudes desde Swagger y compartí las respuestas obtenidas. |

## Reflexión

Utilicé la IA como apoyo para comprender los requisitos del proyecto,
organizar las tareas y obtener ejemplos sobre Express, PostgreSQL,
pruebas, documentación, GitHub y Railway. Las respuestas me sirvieron
como guía para investigar y revisar las distintas partes de la API. Es
importante comprobar y adaptar los ejemplos al código real del proyecto
antes de utilizarlos.

En la etapa final, ChatGPT también generó pruebas adicionales y ayudó a actualizar la documentación. Ejecuté las pruebas y comprobé los resultados. Los mocks permiten comprobar comportamientos y parámetros sin conectarse a PostgreSQL, por lo que los resultados no sustituyen una prueba de integración real.

También realicé pruebas manuales contra la API desplegada en Railway y compartí sus resultados para revisar la documentación.
