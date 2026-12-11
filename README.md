# QA Automation Framework

Proyecto de certificación para automatizar pruebas de API y de interfaz en TestYard y Practice Software Testing (Toolshop), con ejecución continua en GitHub Actions.

## Alcance

- **Newman:** 15 solicitudes de prueba en una colección Postman (8 TestYard y 7 Toolshop).
- **Playwright API:** 10 escenarios (5 por aplicación).
- **Playwright UI:** 10 escenarios (5 por aplicación).
- **CI:** un workflow en `.github/workflows/ci.yml` para `push` y `pull_request` hacia `main`.
- **Documentación:** [plan de pruebas](TEST_PLAN.md) y [casos de prueba](TEST_CASES.md).

El proyecto realiza operaciones CRUD solo en el sandbox aislado de TestYard. En Toolshop, los escenarios modifican únicamente el estado de sesión de las pruebas; no crean pedidos ni realizan pagos.

## Tecnologías

- Node.js 24 y npm
- Postman y Newman
- Playwright Test
- GitHub Actions

## Requisitos

1. Node.js 24 o superior compatible con `@playwright/test` 1.65.2.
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

Para el login de Toolshop, configura localmente un archivo `.env` (ignorado por Git) con las credenciales de demostración publicadas en la [documentación oficial de Toolshop](https://api.practicesoftwaretesting.com/api/documentation):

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

La colección se encuentra en `postman/collections/api-tests.postman_collection.json`; el ambiente está en `postman/environments/testing.postman_environment.json`. Importa ambos archivos en Postman para revisar o ejecutar la colección manualmente.

## Reportes

- Newman: `reports/newman-results.xml` (JUnit).
- Playwright: `playwright-report/` (reporte HTML).
- Evidencia de fallos: `test-results/` (traces, capturas y video cuando corresponda).

Los archivos generados se excluyen del control de versiones. GitHub Actions los publica como artifacts de cada ejecución.

## GitHub Actions

Antes de ejecutar el workflow, agrega estas credenciales de la cuenta de demostración en **Settings → Secrets and variables → Actions → Secrets**:

- `TOOLSHOP_DEMO_EMAIL`
- `TOOLSHOP_DEMO_PASSWORD`

Opcionalmente, configura `TESTYARD_SANDBOX_ID` como variable de Actions. Si no se configura, se usa el identificador por defecto de este proyecto. El sandbox ID no es una contraseña; usa un valor único si lo compartes con otros estudiantes.

El workflow ejecuta Newman, las pruebas API de Playwright y las pruebas UI de Playwright, y carga los reportes incluso si una etapa falla. No despliega aplicaciones.

## Referencias

- [TestYard API reference](https://testyard.onrender.com/practice/api-docs)
- [TestYard OpenAPI document](https://testyard.onrender.com/api/openapi.json)
- [Toolshop Swagger](https://api.practicesoftwaretesting.com/api/documentation)
- [Playwright Test](https://playwright.dev/docs/intro)
- [GitHub Actions](https://docs.github.com/en/actions)
