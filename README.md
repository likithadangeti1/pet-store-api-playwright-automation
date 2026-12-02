# Pet Store API Automation

API tests for the Swagger Petstore using Cucumber.js, Gherkin, and Playwright's API request support.

## Requirements

- Node.js 18 or newer
- npm

## Install

```bash
npm install
```

## Run tests

```bash
# Run all scenarios
npm test

# Run scenarios tagged @smoke
npm run test:smoke

# Run scenarios tagged @regression
npm run test:regression
```

Each test run prints a concise progress summary in the terminal and generates a
readable HTML report at `reports/cucumber.html`. Open that file in a browser to
review scenario results and step details. The `reports/` directory is ignored by
Git.

The API base URL defaults to `https://petstore.swagger.io/v2`. Override it with
the `PETSTORE_BASE_URL` environment variable:

```bash
PETSTORE_BASE_URL=https://petstore.swagger.io/v2 npm test
```