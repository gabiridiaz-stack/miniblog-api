# Registro del uso de IA

Herramienta utilizada: **Claude**.

## Prompts utilizados y cómo influyeron

  -----------------------------------------------------------------------------
  \#                Prompt (resumen)  Cómo influyó en el      Qué revisé / hice
                                      desarrollo              yo
  ----------------- ----------------- ----------------------- -----------------
  1                 Compartí la       Recibí una explicación  Revisé la
                    consigna del      de los requisitos de la planificación y
                    proyecto y pedí   API REST, un plan de    la utilicé como
                    que me explicara  trabajo estimado para   guía para
                    qué era           cinco horas y la        organizar las
                    obligatorio, qué  relación entre          tareas del
                    era opcional y    `authors` y `posts`.    proyecto.
                    cómo organizar el                         
                    trabajo.                                  

  2                 Pedí el script    Obtuve ejemplos de      Revisé las
                    SQL para crear    creación de tablas,     consultas y las
                    las tablas        explicación de          explicaciones
                    `authors` y       `SERIAL`, `UNIQUE`,     para comprender
                    `posts`, sus      claves foráneas e       cómo se
                    claves foráneas e índices, diferencias    relacionan las
                    índices, además   entre                   tablas y cómo
                    de consultas de   `ON DELETE CASCADE` y   comprobar su
                    prueba y datos    `ON DELETE SET NULL`, y funcionamiento.
                    iniciales.        consultas SQL para      
                                      probar la base.         

  3                 Consulté cómo     Recibí una propuesta de Revisé la
                    organizar las     estructura separada en  estructura
                    carpetas de una   rutas, controladores,   propuesta y la
                    API Express y     servicios, middlewares  configuración
                    cómo configurar   y configuración, además para entender la
                    `dotenv` y la     de ejemplos para        responsabilidad
                    conexión a        proteger las variables  de cada parte.
                    PostgreSQL con    de entorno y reutilizar 
                    `pg`.             conexiones mediante     
                                      `Pool`.                 

  4                 Pedí ejemplos de  Obtuve ejemplos de      Revisé los
                    CRUD para         operaciones CRUD, una   ejemplos y las
                    `authors`,        explicación de las      aclaraciones para
                    consultas SQL     consultas               comprender cómo
                    parametrizadas,   parametrizadas con `$1` responder a las
                    códigos HTTP y    y una referencia de los solicitudes y
                    explicación del   códigos HTTP. También   evitar errores en
                    orden de las      se aclaró cuándo el     las rutas y
                    rutas.            orden de las rutas      consultas.
                                      puede generar           
                                      conflictos en Express.  

  5                 Consulté cómo     Recibí un ejemplo de    Revisé la lógica
                    validar los datos middleware de           de validación y
                    de entrada,       validación, la          manejo de errores
                    manejar emails    explicación del código  para identificar
                    duplicados y      `23505` de PostgreSQL y cómo responder
                    centralizar los   un ejemplo de           ante datos
                    errores en        middleware global de    incorrectos o
                    Express.          errores.                duplicados.

  6                 Pedí ejemplos de  Recibí un ejemplo de    Revisé los
                    tests con Jest y  test para un endpoint y ejemplos y las
                    Supertest y       una explicación de las  explicaciones
                    consulté la       ventajas y limitaciones para comprender
                    diferencia entre  de los mocks y de las   qué comprueba
                    usar mocks y una  pruebas contra una base cada tipo de
                    base de datos     real. También entendí   test.
                    real.             por qué conviene        
                                      separar `app.js` de     
                                      `server.js`.            

  7                 Consulté cómo     Obtuve una explicación  Revisé la
                    documentar los    de la estructura de     estructura y las
                    endpoints con     `openapi.yaml`, un      recomendaciones
                    OpenAPI y cómo    ejemplo de              para identificar
                    mostrar Swagger   configuración de        qué información
                    UI desde Express. Swagger UI y            debe quedar
                                      sugerencias para        documentada.
                                      completar la            
                                      documentación de        
                                      respuestas y errores.   

  8                 Pedí ayuda con    Recibí ejemplos de      Revisé los
                    los commits, la   mensajes de commit,     comandos y las
                    publicación en    comandos para comprobar recomendaciones
                    GitHub y la       si `.env` está siendo   para gestionar
                    protección del    ignorado y              los cambios y
                    archivo `.env`.   explicaciones de los    evitar publicar
                                      comandos principales de información
                                      Git. También se indicó  sensible.
                                      que, si se publican     
                                      credenciales, deben     
                                      cambiarse.              

  9                 Consulté cómo     Recibí una guía de      Revisé los pasos
                    desplegar la API  despliegue, una         y las variables
                    con PostgreSQL en explicación de la       de entorno
                    Railway y cómo    diferencia entre las    necesarias para
                    resolver errores  URLs interna y pública  comprender la
                    de producción.    de PostgreSQL y una     configuración del
                                      lista de puntos para    despliegue.
                                      revisar ante errores.   

  10                Pedí ayuda para   Recibí una lista de los Revisé las
                    organizar el      contenidos que debe     recomendaciones
                    README y revisar  incluir el README y     para mejorar las
                    si las            observaciones sobre la  instrucciones de
                    instrucciones     creación de la base de  instalación y
                    eran suficientes  datos desde Windows, el ejecución del
                    para otra         uso de pgAdmin y el     proyecto.
                    persona.          puerto de PostgreSQL.   
  -----------------------------------------------------------------------------

## Reflexión

Utilicé la IA como apoyo para comprender los requisitos del proyecto,
organizar las tareas y obtener ejemplos sobre Express, PostgreSQL,
pruebas, documentación, GitHub y Railway. Las respuestas me sirvieron
como guía para investigar y revisar las distintas partes de la API. Es
importante comprobar y adaptar los ejemplos al código real del proyecto
antes de utilizarlos.