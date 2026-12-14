# Test Plan — QA Automation Framework

## Proyecto

**QA Automation Framework** es un proyecto académico de automatización para validar APIs REST y flujos de interfaz web en TestYard y Practice Software Testing (Toolshop).

## Objetivos

- Comprobar contratos básicos de servicios REST: códigos HTTP, formato y campos de respuesta.
- Automatizar escenarios UI representativos con localizadores accesibles y aserciones web-first.
- Ejecutar las pruebas de forma reproducible localmente y en GitHub Actions.
- Conservar reportes y evidencia cuando una prueba falla.

## Aplicaciones bajo prueba

| Aplicación | Uso en el proyecto | Límites |
|---|---|---|
| TestYard | API y UI: usuarios de sandbox, formularios, dropdowns y contenido dinámico | Todas las escrituras API incluyen X-Sandbox; datos de prueba usan valores ficticios. |
| Practice Software Testing — Toolshop | API y UI: productos, búsqueda, categorías, marcas y login de demostración | CI usa la instancia local oficial con datos sembrados; no se crean pedidos ni se realizan pagos. Las ejecuciones locales apuntan al sitio público por defecto. |

## Inventario de endpoints

Las rutas son relativas a la URL base configurada para cada ambiente. TestYard usa el header X-Sandbox en sus solicitudes de sandbox. Toolshop usa la API pública local en CI y puede usar la API pública remota en una ejecución local.

| Aplicación | Método | Endpoint | Propósito |
|---|---|---|---|
| TestYard | GET | /api/health | Verificar disponibilidad del servicio |
| TestYard | GET | /api/users?per_page=1 | Consultar usuarios paginados |
| TestYard | POST | /api/users | Crear usuario de prueba |
| TestYard | GET | /api/users/{id} | Consultar usuario por ID |
| TestYard | PUT | /api/users/{id} | Actualizar usuario de prueba |
| TestYard | DELETE | /api/users/{id} | Eliminar usuario de prueba |
| TestYard | GET | /api/auth/profile | Validar acceso al perfil sin autenticación |
| Toolshop | GET | /products?page=1 | Consultar catálogo |
| Toolshop | GET | /products/{id} | Consultar detalle de producto |
| Toolshop | GET | /categories | Consultar categorías |
| Toolshop | GET | /brands | Consultar marcas |
| Toolshop | GET | /products/search?q={query} | Buscar productos |
| Toolshop | POST | /users/login | Autenticar usuario demo o validar rechazo |

## Alcance de pruebas

- 15 solicitudes en Newman: 8 TestYard y 7 Toolshop.
- 10 escenarios de API con Playwright: 5 por aplicación.
- 10 escenarios UI con Playwright: 5 por aplicación.
- Un workflow de CI en push y pull_request a main.
- Pruebas positivas y negativas para validar respuestas y mensajes de error.

## Fuera de alcance

- Pruebas de carga, fuzzing, exploración de vulnerabilidades o intentos repetidos de autenticación.
- Operaciones de compra, pago, despliegue o cambios en aplicaciones de producción.
- Pruebas destructivas en datos compartidos de Toolshop.

## Herramientas y tipos de prueba

| Herramienta | Tipo | Resultado |
|---|---|---|
| Postman / Newman | API | Colección exportable, ejecutable por CLI y reporte JUnit. |
| Playwright Test | API | Aserciones sobre respuestas REST; datos de TestYard creados y limpiados por prueba. |
| Playwright Test | UI | Flujos de formulario, búsqueda, filtros, login demo y carga dinámica. |
| GitHub Actions | Integración continua | Ejecución en Ubuntu al recibir push o pull request a main. |

## Criterios de aceptación

1. La colección contiene al menos 15 solicitudes de prueba y puede ejecutarse con Newman.
2. Hay 10 escenarios Playwright API y 10 escenarios Playwright UI identificados por ID.
3. Los casos documentan aplicación, precondiciones, pasos, resultado esperado, resultado real y estado.
4. npm test ejecuta Newman y ambas suites Playwright.
5. El workflow instala dependencias y Chromium, ejecuta cada suite y conserva artifacts.
6. El repositorio no contiene tokens, contraseñas privadas ni archivos .env.

## Datos, autenticación y aislamiento

- TestYard recibe un ID de sandbox único en el header X-Sandbox; las pruebas generan usuarios con correos ficticios bajo example.test y los eliminan al terminar.
- CI ejecuta Toolshop en contenedores locales con su cuenta de demostración sembrada; las pruebas de login leen TOOLSHOP_DEMO_EMAIL y TOOLSHOP_DEMO_PASSWORD desde los secretos de GitHub Actions. Las ejecuciones locales pueden usar la cuenta pública por medio de un archivo .env ignorado por Git.
- La prueba negativa de login usa un correo inexistente para no bloquear una cuenta demo.
- Los casos se ejecutan con un worker de Playwright para evitar colisiones y carga innecesaria sobre los sitios demo.

## Riesgos y limitaciones

- Las aplicaciones son servicios públicos de práctica; cambios, límites de tasa, mantenimiento o latencia pueden causar fallos temporales.
- GitHub Actions necesita internet para instalar dependencias, descargar Chromium e imágenes de Docker, y llegar al servicio TestYard.
- El sitio público de Toolshop presenta protección anti-bot al runner de GitHub Actions; por eso CI ejecuta la aplicación oficial localmente. La primera descarga de imágenes puede aumentar la duración del workflow.
- El sandbox ID por defecto debe cambiarse si varios estudiantes comparten la misma partición.
- La estructura del DOM puede cambiar; los Page Objects mantienen los selectores en un lugar central.
