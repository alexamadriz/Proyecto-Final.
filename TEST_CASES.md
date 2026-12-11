# Test Cases and Execution Results

Execution date: 2026-12-11. The 15 Newman requests, 10 Playwright API tests, and 10 Playwright UI tests passed against the public practice applications. The Toolshop demo credentials were supplied through the process environment and are not stored in this report or repository.

## Newman collection — 15 requests

| ID | Scenario | Expected result | Actual result | Status |
|---|---|---|---|---|
| TY-API-01 | List TestYard users | HTTP 200 and paginated `data` array | HTTP 200; paginated array returned | PASS |
| TY-API-02 | Create sandbox user | HTTP 201 and response includes an ID | HTTP 201; `data.id` returned | PASS |
| TY-API-03 | Retrieve created user | HTTP 200 and matching email | HTTP 200; email matched generated test email | PASS |
| TY-API-04 | Update created user | HTTP 200 and updated job | HTTP 200; job updated | PASS |
| TY-API-05 | Delete created user | HTTP 204 | HTTP 204; sandbox record deleted | PASS |
| TY-API-06 | Retrieve deleted user | HTTP 404 | HTTP 404 | PASS |
| TY-API-07 | Create user without required job | HTTP 400 | HTTP 400 | PASS |
| TY-API-08 | Read profile without token | HTTP 401 | HTTP 401 | PASS |
| TS-API-01 | List Toolshop products | HTTP 200 and non-empty product list | HTTP 200; products returned | PASS |
| TS-API-02 | Retrieve listed product by ID | HTTP 200 and product ID present | HTTP 200; product ID matched | PASS |
| TS-API-03 | List Toolshop categories | HTTP 200 and JSON response | HTTP 200; JSON response | PASS |
| TS-API-04 | List Toolshop brands | HTTP 200 and JSON response | HTTP 200; JSON response | PASS |
| TS-API-05 | Search for the first product in the current catalog | HTTP 200 and a result matching the product name | HTTP 200; catalog-derived query returned a match | PASS |
| TS-API-06 | Log in with Toolshop demo account | HTTP 200 and bearer token | HTTP 200; bearer token returned | PASS |
| TS-API-07 | Log in with unknown account | HTTP 401 | HTTP 401 | PASS |

Newman summary: 15 requests, 25 assertions, 0 failures.

## Playwright API — 10 tests

| ID | Scenario | Expected result | Actual result | Status |
|---|---|---|---|---|
| TY-PW-API-01 | TestYard health endpoint | HTTP 200 | HTTP 200 | PASS |
| TY-PW-API-02 | TestYard paginated users list | HTTP 200 and `data` array | HTTP 200; array returned | PASS |
| TY-PW-API-03 | Create and retrieve sandbox user | HTTP 201, matching email on read, then cleanup | Create/read passed; generated user deleted | PASS |
| TY-PW-API-04 | Update generated sandbox user | HTTP 200 and updated job, then cleanup | Update passed; generated user deleted | PASS |
| TY-PW-API-05 | Reject user creation without job | HTTP 400 | HTTP 400 | PASS |
| TS-PW-API-01 | Toolshop products endpoint | HTTP 200 and product data | HTTP 200; products returned | PASS |
| TS-PW-API-02 | Retrieve product returned by list | HTTP 200 and matching product ID | HTTP 200; ID matched | PASS |
| TS-PW-API-03 | Categories and brands | Both endpoints return HTTP 200 and data | Both returned HTTP 200 with data | PASS |
| TS-PW-API-04 | Search catalog using the first listed product name | HTTP 200 and at least one matching product | HTTP 200; catalog-derived query matched | PASS |
| TS-PW-API-05 | Demo and unknown-account login | Demo HTTP 200 with token; unknown account HTTP 401 | Both expected responses observed | PASS |

Playwright API summary: 10 passed, 0 failed.

## Playwright UI — 10 tests

| ID | Scenario | Expected result | Actual result | Status |
|---|---|---|---|---|
| TY-UI-01 | Load TestYard home page | Expected page title and heading visible | Title and heading visible | PASS |
| TY-UI-02 | Submit empty TestYard form | Required-field errors shown, including country | Seven errors and country error shown | PASS |
| TY-UI-03 | Submit valid TestYard form | Submitted email appears in result summary | Submitted email displayed | PASS |
| TY-UI-04 | Change fruit selection | Result updates to `Selected: banana` | Selection result updated | PASS |
| TY-UI-05 | Reveal hidden TestYard greeting | “Hello World!” becomes visible after Start | Greeting became visible | PASS |
| TS-UI-01 | Load Toolshop catalog | Catalog heading and product link visible | Heading and product link visible | PASS |
| TS-UI-02 | Search Toolshop for Hammer | Search term and matching product visible | Search term and product visible | PASS |
| TS-UI-03 | Select Hand Tools category | Checkbox is checked and products remain visible | Filter checked; products visible | PASS |
| TS-UI-04 | Log in with demo customer | My account page is displayed | My account heading displayed | PASS |
| TS-UI-05 | Reject unknown Toolshop account | Login error is displayed | Login error displayed | PASS |

Playwright UI summary: 10 passed, 0 failed.

## Overall

**35/35 test cases passed.** Newman generated a JUnit report at `reports/newman-results.xml`; Playwright generates its HTML report in `playwright-report/`. GitHub Actions uploads reports and failure evidence as a seven-day artifact. The generated reports and browser traces are ignored by Git so credentials or run-specific data are not committed.
