# Learn Playwright B40

Playwright test automation project for the OrangeHRM demo application, with additional examples and local-app test coverage.

## Test Areas

- Login validation
- PIM: add employee
- Admin: add job title
- Buzz: post a message
- Playwright website navigation examples
- Local todo application example

## Prerequisites

- Node.js (LTS release recommended)
- npm
- Playwright browser binaries
- Internet access for the OrangeHRM demo site

## Setup

```powershell
npm install
npx playwright install
```

For a complete browser setup on Linux CI, use:

```powershell
npx playwright install --with-deps
```

## Environment Variables

[playwright.config.js](playwright.config.js) loads values from a local `.env` file using `dotenv`. Create the file in the project root:

```dotenv
APP_USERNAME=Admin
APP_PASSWORD=admin123
DLNUMBER=your-test-value
```

| Variable | Required | Used by |
| --- | --- | --- |
| `APP_USERNAME` | Yes | OrangeHRM login tests |
| `APP_PASSWORD` | Yes | OrangeHRM login tests |
| `DLNUMBER` | Test-specific | The Add Job Title test's note field |
| `CI` | No | Playwright configuration to detect a CI environment |

- `.env` is ignored by Git. Do not commit credentials or other secrets.
- `CI` is normally set automatically by the CI runner.
- In GitHub Actions, configure `APP_USERNAME` and `APP_PASSWORD` as secrets in the repository or `QA` environment. [.github/workflows/playwright.yml](.github/workflows/playwright.yml) maps both secrets to environment variables.
- If `DLNUMBER` is needed in CI, add it to the workflow environment or as a GitHub Actions secret before running the tests.
- Missing environment variables may cause login or test-input steps to fail.

## Running Tests

Run the complete configured test suite:

```powershell
npx playwright test
```

Run tests with Playwright UI mode:

```powershell
npx playwright test --ui
```

Run a specific test file:

```powershell
npx playwright test tests/login.spec.js
npx playwright test tests/PIM/addemployee.spec.js
npx playwright test tests/admin/addjobtitle.spec.js
npx playwright test tests/buzz/postamessage.spec.js
```

Run tests in a named project:

```powershell
npx playwright test --project=chromium
npx playwright test --project="Microsoft Edge"
npx playwright test --project="Google Chrome"
```

Open the latest HTML report:

```powershell
npx playwright show-report
```

## Project Structure

```text
.github/workflows/       GitHub Actions Playwright workflow
testdata/                JSON test data
tests/                   Playwright test specifications
  PIM/                   PIM module tests
  admin/                 Admin module tests
  buzz/                  Buzz module tests
playwright.config.js     Playwright configuration
package.json             npm dependencies and project metadata
```

## Configuration

[playwright.config.js](playwright.config.js) uses:

- OrangeHRM demo URL: `https://opensource-demo.orangehrmlive.com`
- Test directory: `tests/`
- Chromium, Microsoft Edge, and Google Chrome projects
- 3 local workers and up to 2 retries
- HTML and list reporters
- Trace, screenshot, and video recording
- 60-second test timeout and 20-second expectation timeout

Browser execution is headed by default in UI mode and headless in normal test runs.

## Test Data

Login and module data are stored in JSON files under [testdata/](testdata/). Update these files to change credentials or test values without editing the test specifications.

The included OrangeHRM tests use the demo site's standard credentials:

- Username: `Admin`
- Password: `admin123`

The demo credentials are public demo values and may change if the site is modified or unavailable.

## Generated Files

Playwright output is generated in ignored directories:

- `test-results/` - traces, screenshots, videos, and failure artifacts
- `playwright-report/` - HTML test report

Do not commit generated browser reports or test artifacts.

## CI

[.github/workflows/playwright.yml](.github/workflows/playwright.yml) runs the Playwright suite on pushes and pull requests targeting `main` or `master`. It installs dependencies and browsers, executes tests, and uploads the HTML report as a workflow artifact.
