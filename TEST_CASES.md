# Test Cases and Execution Results

Execution date: 2026-12-11. Evidence: [GitHub Actions run #16](https://github.com/alexamadriz/qa-final-project/actions/runs/48922315053), where Newman, Playwright API, and Playwright UI all passed. Demo credentials are supplied through environment variables and are not recorded here or in the repository.

Each case includes the fields required by the project guide: Test ID, Application, Test Name, Preconditions, Test Steps, Expected Result, Actual Result, and Status.

## Newman collection — 15 requests

| Test ID | Application | Test Name | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| TY-API-01 | TestYard | List TestYard users | TestYard API and sandbox ID are available. | Send GET /api/users?per_page=1 with X-Sandbox. | HTTP 200 and a paginated data array. | HTTP 200; paginated array returned. | PASS |
| TY-API-02 | TestYard | Create sandbox user | TestYard API and sandbox ID are available. | POST /api/users with a unique fictional QA user. | HTTP 201 and a generated user ID. | HTTP 201; data.id returned for subsequent requests. | PASS |
| TY-API-03 | TestYard | Retrieve created user | TY-API-02 created a user in the same sandbox. | GET /api/users/{id} using the saved testyard_user_id. | HTTP 200 and email matches the generated email. | HTTP 200; email matched generated test email. | PASS |
| TY-API-04 | TestYard | Update created user | TY-API-02 created a user in the same sandbox. | PUT /api/users/{id} with an updated job. | HTTP 200 and updated job is returned. | HTTP 200; job updated. | PASS |
| TY-API-05 | TestYard | Delete created user | A generated TestYard user exists in the sandbox. | DELETE /api/users/{id}. | HTTP 204. | HTTP 204; sandbox record deleted. | PASS |
| TY-API-06 | TestYard | Retrieve deleted user | TY-API-05 deleted the generated user. | GET /api/users/{id} after deletion. | HTTP 404. | HTTP 404. | PASS |
| TY-API-07 | TestYard | Reject incomplete user | TestYard API and sandbox ID are available. | POST /api/users with required job omitted. | HTTP 400. | HTTP 400. | PASS |
| TY-API-08 | TestYard | Require authentication for profile | No authentication token is supplied. | GET /api/auth/profile without a token. | HTTP 401. | HTTP 401. | PASS |
| TS-API-01 | Toolshop | List products | Toolshop API is available. | GET /products?page=1. | HTTP 200 and non-empty product list. | HTTP 200; products returned. | PASS |
| TS-API-02 | Toolshop | Retrieve listed product by ID | TS-API-01 returned a product ID. | GET /products/{id} using the listed product ID. | HTTP 200 and response product ID matches. | HTTP 200; product ID matched. | PASS |
| TS-API-03 | Toolshop | List categories | Toolshop API is available. | GET /categories. | HTTP 200 and JSON response. | HTTP 200; JSON response. | PASS |
| TS-API-04 | Toolshop | List brands | Toolshop API is available. | GET /brands. | HTTP 200 and JSON response. | HTTP 200; JSON response. | PASS |
| TS-API-05 | Toolshop | Search for a product | Toolshop API is available and search query is configured. | GET /products/search?q={query}. | HTTP 200 and a result matching the product name. | HTTP 200; catalog-derived query returned a match. | PASS |
| TS-API-06 | Toolshop | Log in with demo account | Demo credentials are provided through environment variables. | POST /users/login with the demo email and password. | HTTP 200 and bearer token is returned. | HTTP 200; bearer token returned. | PASS |
| TS-API-07 | Toolshop | Reject unknown account | Toolshop API is available; use a fictional account. | POST /users/login with an unknown email and test-only password. | Authentication error, HTTP 401. | HTTP 401. | PASS |

Newman summary: 15 requests, 25 assertions, 0 failures.

## Playwright API — 10 tests

| Test ID | Application | Test Name | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| TY-PW-API-01 | TestYard | Health endpoint | TestYard API and sandbox ID are available. | GET /api/health with X-Sandbox. | HTTP 200. | HTTP 200. | PASS |
| TY-PW-API-02 | TestYard | Paginated users list | TestYard API and sandbox ID are available. | GET /api/users?per_page=1 with X-Sandbox. | HTTP 200 and data is an array. | HTTP 200; array returned. | PASS |
| TY-PW-API-03 | TestYard | Create and retrieve sandbox user | TestYard sandbox is available. | Create a fictional user; retrieve by returned ID; delete it in cleanup. | HTTP 201 on create; HTTP 200 and matching email on read; cleanup succeeds. | Create/read passed; generated user deleted. | PASS |
| TY-PW-API-04 | TestYard | Update generated sandbox user | TestYard sandbox is available. | Create a fictional user; update job; verify response; delete in cleanup. | HTTP 200 and updated job is returned; cleanup succeeds. | Update passed; generated user deleted. | PASS |
| TY-PW-API-05 | TestYard | Reject user missing required job | TestYard API and sandbox ID are available. | POST /api/users with name only and X-Sandbox. | HTTP 400. | HTTP 400. | PASS |
| TS-PW-API-01 | Toolshop | Products endpoint | Toolshop API is available. | GET /products?page=1. | HTTP 200 and non-empty product data. | HTTP 200; products returned. | PASS |
| TS-PW-API-02 | Toolshop | Retrieve listed product | Toolshop API is available and catalog has products. | List products; GET /products/{id} for the first result. | HTTP 200 and matching product ID. | HTTP 200; ID matched. | PASS |
| TS-PW-API-03 | Toolshop | Categories and brands | Toolshop API is available. | GET /categories and GET /brands. | Both endpoints return HTTP 200 and data. | Both returned HTTP 200 with data. | PASS |
| TS-PW-API-04 | Toolshop | Search catalog by product name | Toolshop API is available and catalog has products. | Read first product name; GET /products/search with that name. | HTTP 200 and at least one matching product. | HTTP 200; catalog-derived query matched. | PASS |
| TS-PW-API-05 | Toolshop | Demo and unknown-account login | Demo credentials are configured; a fictional account is used for the negative case. | POST /users/login with demo credentials; repeat with unknown account. | Demo login returns HTTP 200 and token; unknown account returns HTTP 401. | Both expected responses observed. | PASS |

Playwright API summary: 10 passed, 0 failed.

## Playwright UI — 10 tests

| Test ID | Application | Test Name | Preconditions | Test Steps | Expected Result | Actual Result | Status |
|---|---|---|---|---|---|---|---|
| TY-UI-01 | TestYard | Load home page | TestYard web app is available. | Open the home page; check page title and main heading. | Page title and main heading are visible. | Title and heading visible. | PASS |
| TY-UI-02 | TestYard | Validate empty form | TestYard inputs page is available; form starts empty. | Open inputs page; click Submit without entering values. | Required-field validation appears, including country error. | Seven errors and country error shown. | PASS |
| TY-UI-03 | TestYard | Submit valid form | TestYard inputs page is available; use a unique fictional email. | Fill required fields; submit; find the submitted email in the result. | Submitted email is displayed. | Submitted email displayed. | PASS |
| TY-UI-04 | TestYard | Select fruit dropdown option | TestYard dropdowns page is available. | Select Banana in Favourite fruit. | Selected: banana is displayed. | Selection result updated. | PASS |
| TY-UI-05 | TestYard | Reveal dynamic greeting | TestYard dynamic-loading page is available. | Verify greeting is hidden; click Start; verify Hello World! is visible. | Greeting becomes visible after Start. | Greeting became visible. | PASS |
| TS-UI-01 | Toolshop | Load product catalog | Toolshop web app and product API are available. | Open home page; verify document title and first product link. | Catalog page title and a product link are visible. | Page title and first product link visible. | PASS |
| TS-UI-02 | Toolshop | Search for Hammer | Toolshop catalog is available. | Open home page; search for Hammer; inspect search result. | Search term and matching Hammer product are visible. | Search term and product visible. | PASS |
| TS-UI-03 | Toolshop | Filter by category | Toolshop catalog and Hand Tools category are available. | Open home page; select Hand Tools checkbox. | Checkbox is checked and products remain visible. | Filter checked; products visible. | PASS |
| TS-UI-04 | Toolshop | Log in with demo customer | Toolshop demo credentials are supplied through environment variables. | Open login page; enter demo credentials; submit. | My account page is displayed. | My account heading displayed. | PASS |
| TS-UI-05 | Toolshop | Reject unknown login | Toolshop login page is available; use a fictional account. | Enter unknown email and test-only password; submit. | Login error is displayed. | Login error displayed. | PASS |

Playwright UI summary: 10 passed, 0 failed.

## Overall

**35/35 automated test cases passed.** Newman generated a JUnit report at reports/newman-results.xml; Playwright generates its HTML report in playwright-report/. GitHub Actions uploads reports and failure evidence as a seven-day artifact. Generated reports and browser traces are ignored by Git.
