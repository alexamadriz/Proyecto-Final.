# QA Automation Framework

Proyecto de certificación para automatizar pruebas de API y de interfaz en TestYard y Practice Software Testing (Toolshop), con ejecución continua en GitHub Actions.

## Objetivos

- Validar servicios REST con comprobaciones de estado HTTP, formato, estructura de datos y escenarios negativos.
- Automatizar flujos funcionales de TestYard y Toolshop con Playwright.
- Ejecutar las colecciones y suites de forma reproducible con Newman, Playwright y GitHub Actions.
- Conservar reportes y evidencias de ejecución para revisar resultados y fallos.

## Alcance

- **Newman:** 15 solicitudes de prueba en una colección Postman (8 TestYard y 7 Toolshop).
- **Playwright API:** 10 escenarios (5 por aplicación).
- **Playwright UI:** 10 escenarios (5 por aplicación).
- **CI:** un workflow en .github/workflows/ci.yml para push y pull_request hacia main.
- **Documentación:** [plan de pruebas](TEST_PLAN.md), [casos de prueba](TEST_CASES.md) e inventario de endpoints incluido en el plan.

El proyecto realiza operaciones CRUD solo en el sandbox aislado de TestYard. En Toolshop, los escenarios modifican únicamente el estado de sesión de las pruebas; no crean pedidos ni realizan pagos.

## Tecnologías

- Node.js 24 y npm
- Postman y Newman
- Playwright Test
- Docker Compose para la instancia local de Toolshop usada en CI
- GitHub Actions

## Requisitos

1. Node.js 24 o superior compatible con @playwright/test 1.65.2.
2. Git.
3. Postman, opcional para importar y revisar la colección gráfica.
4. Acceso a internet para instalar dependencias y ejecutar pruebas contra los sitios de práctica.

## Instalación

```bash
git clone https://github.com/alexamadriz/qa-final-project.git
cd qa-final-project
npm ci
npx playwright install chromium
```

Para ejecutar las pruebas localmente contra el sitio público, configura un archivo .env (ignorado por Git) con la cuenta de demostración publicada por Toolshop:

```dotenv
TESTYARD_SANDBOX_ID=qa-final-project-alexamadriz
TOOLSHOP_DEMO_EMAIL=
TOOLSHOP_DEMO_PASSWORD=
```

No guardes credenciales reales en el repositorio. La colección usa variables de entorno de Postman; el archivo exportado contiene valores vacíos para el correo y la contraseña.

## Ejecutar

```bash
npm run test:newman
npm run test:api
npm run test:ui
npm test
```

La colección se encuentra en postman/collections/api-tests.postman_collection.json; el ambiente está en postman/environments/testing.postman_environment.json. Importa ambos archivos en Postman para revisar o ejecutar la colección manualmente.

## Reportes

- Newman: reports/newman-results.xml (JUnit).
- Playwright: playwright-report/ (reporte HTML).
- Evidencia de fallos: test-results/ (traces, capturas y video cuando corresponda).

Los archivos generados se excluyen del control de versiones. GitHub Actions los publica como artifacts de cada ejecución.

## GitHub Actions

El workflow se ejecuta con cada push o pull request hacia main. [Consulta el workflow y sus ejecuciones en GitHub Actions](https://github.com/alexamadriz/qa-final-project/actions).

Opcionalmente, configura TESTYARD_SANDBOX_ID como variable de Actions. Si no se configura, se usa el identificador de sandbox por defecto de este proyecto. El sandbox ID no es una contraseña; usa un valor único si lo compartes con otros estudiantes.

El workflow levanta la versión oficial local de Toolshop con Docker Compose, carga sus datos de demostración y ejecuta contra ella las pruebas Toolshop de Newman y Playwright. Esto evita depender del sitio público, que devuelve HTTP 403 al runner de GitHub Actions. Las pruebas de TestYard siguen usando el servicio público.

Las imágenes oficiales se descargan al primer uso y pueden tardar varios minutos. El workflow elimina los contenedores y volúmenes al terminar, y publica los reportes incluso si una suite falla. La cuenta demo de Toolshop se toma de los secretos de Actions TOOLSHOP_DEMO_EMAIL y TOOLSHOP_DEMO_PASSWORD; no guardes sus valores en archivos del repositorio. No despliega aplicaciones públicamente.

## Referencias

- [TestYard API reference](https://testyard.onrender.com/practice/api-docs)
- [TestYard OpenAPI document](https://testyard.onrender.com/api/openapi.json)
- [Toolshop Swagger](https://api.practicesoftwaretesting.com/api/documentation)
- [Toolshop Docker Compose y cuentas de demostración](https://github.com/testsmith-io/practice-software-testing)
- [Licencia de Toolshop](https://github.com/testsmith-io/practice-software-testing/blob/main/LICENSE)
- [Playwright Test](https://playwright.dev/docs/intro)
- [GitHub Actions](https://docs.github.com/en/actions)
