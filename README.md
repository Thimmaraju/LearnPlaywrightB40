# Learn Playwright B40

A JavaScript Playwright automation project covering the OrangeHRM demo application and additional practice scenarios.

## What is covered

- Login validation
- PIM employee search and employee creation
- Admin job categories, job titles, pay grades, work shifts, and employment status
- Buzz posts
- Recruitment job posts
- Time attendance
- Claims submission
- DemoQA text box automation
- Automation Testing Practice data entry form
- Playwright and page-object examples

## Project structure

```text
.github/
  workflows/playwright.yml  GitHub Actions Playwright workflow
pages/
  login.page.js             Login page object
  admin/
    job-category.page.js    Admin job-category page object
utilities/
  auth.js                   Shared OrangeHRM admin sign-in helper
  test-data.js              JSON loader and generated test data helpers
testdata/
  admin/                    Admin module test data
  buzz/                     Buzz test data
  PIM/                      PIM test data
  recruitment/              Recruitment test data
  time/                     Attendance test data
  automationpractice/
    form.json               Data entry form test data
  demoqadata.json           DemoQA form data
  login.json                Login test data
tests/
  admin/                    Admin module specifications
  buzz/                     Buzz module specifications
  cliams/                   Claims specifications
  PIM/                      PIM module specifications
  recruitment/              Recruitment specifications
  time/                     Time and attendance specifications
  automationpractice-form.spec.js
                            Data entry form test (direct selectors, no POM)
  demoqa.spec.js            DemoQA specification
  login.spec.js             Login specifications
playwright.config.js         Playwright test configuration
package.json                 npm dependencies
package-lock.json            Locked npm dependencies
.env                         Local environment variables (Git-ignored)
```

## Prerequisites

- Node.js LTS
- npm
- Internet access for the OrangeHRM demo and practice sites

## Installation

Install the project dependencies and Playwright browsers:

```powershell
npm ci
npx playwright install
```

For an Ubuntu or GitHub Actions environment:

```powershell
npx playwright install --with-deps
```

## Environment variables

Create a `.env` file in the project root:

```dotenv
APP_USERNAME=Admin
APP_PASSWORD=admin123
DLNUMBER=your-test-value
```

| Variable | Used for |
| --- | --- |
| `APP_USERNAME` | OrangeHRM username in PIM and Admin tests |
| `APP_PASSWORD` | OrangeHRM password in PIM and Admin tests |
| `DLNUMBER` | Optional note text used by the job-title test |
| `CI` | Set automatically by CI; enables CI-specific Playwright behavior |

Do not commit `.env` or credentials. The repository also contains public demo credentials in `testdata/login.json`.

In GitHub Actions, configure `APP_USERNAME`, `APP_PASSWORD`, and optionally `DLNUMBER` as secrets for the `QA` environment.

## Running tests

Run the complete suite:

```powershell
npx playwright test
```

Run in Playwright UI mode:

```powershell
npx playwright test --ui
```

Run one specification:

```powershell
npx playwright test tests/login.spec.js
npx playwright test tests/PIM/addemployee.spec.js
npx playwright test tests/admin/addjobcategory.spec.js
npx playwright test tests/buzz/postamessage.spec.js
npx playwright test tests/recruitment/addjobpost.spec.js
npx playwright test tests/automationpractice-form.spec.js
```

Run a configured browser project:

```powershell
npx playwright test --project=chromium
npx playwright test --project="Microsoft Edge"
npx playwright test --project="Google Chrome"
```

Open the latest HTML report:

```powershell
npx playwright show-report
```

## Configuration

[playwright.config.js](playwright.config.js) configures:

- OrangeHRM base URL: `https://opensource-demo.orangehrmlive.com`
- Test directory: `tests/`
- Chromium project
- Microsoft Edge project using the `msedge` channel
- Google Chrome project using the `chrome` channel
- 3 local workers, 5 workers in CI
- 2 retries
- 120-second test timeout
- 20-second assertion timeout
- One-hour global timeout
- HTML and list reporters
- Trace, screenshot, and video recording
- Headless execution

Common test commands are available as npm scripts:

```powershell
npm test
npm run test:ui
npm run test:headed
```

You can still pass Playwright options through npm, for example `npm test -- tests/login.spec.js`.

## Test data

The JSON files in [testdata/](testdata/) supply inputs for the login, PIM, Admin, Buzz, Recruitment, Time, DemoQA, and Automation Testing Practice specifications. Module tests in [tests/](tests/) import the data where applicable.

[utilities/test-data.js](utilities/test-data.js) provides a path-checked `loadTestData()` helper, generated employee details, and unique names for data-entry tests. [utilities/auth.js](utilities/auth.js) provides `loginAsAdmin(page)`, which uses the configured `APP_USERNAME` and `APP_PASSWORD` values and the shared login page object.

The OrangeHRM demo may reject actions or change locators when the external demo service is modified or unavailable.

## Page objects

Reusable page classes are located in [pages/](pages/). New reusable selectors and actions should be added here when they are shared by multiple specifications.

## Generated output

The following directories are generated and Git-ignored:

- `test-results/` - failure artifacts, traces, screenshots, and videos
- `playwright-report/` - HTML report

## CI

[.github/workflows/playwright.yml](.github/workflows/playwright.yml) runs on:

- Pushes and pull requests targeting `main` or `master`
- A scheduled cron trigger

The workflow:

1. Uses the `QA` environment and its secrets
2. Installs dependencies with `npm ci`
3. Installs browser dependencies
4. Runs the Chromium project
5. Uploads `playwright-report/` as an artifact
