# Playwright UI Test Automation Pet Project

This repository is a personal pet project for practicing Playwright UI test automation using TypeScript and the Page Object Model.

The tests target the TestDino demo store:

- Base URL: `https://storedemo.testdino.com`

## What This Project Covers

- Login testing
- Product catalog validation
- Search testing
- Wishlist testing
- Cart drawer validation
- My Cart page validation
- Account profile checks
- Address add, edit, and delete flows
- Logout testing

## Tech Stack

- Playwright
- TypeScript
- Node.js
- Allure Reporter

## Project Structure

```text
lib/
  datafactory/
  fixtures/
  pages/
tests/
playwright.config.ts
README.md
```

## Setup

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

Create a local environment file:

```bash
cp .env.example .env
```

Add your local test credentials to `.env`.

## Run Tests

Run all tests:

```bash
npm test
```

Run headed:

```bash
npm run test:headed
```

Run UI mode:

```bash
npm run test:ui
```

Run debug mode:

```bash
npm run test:debug
```

## Reports

Open the Playwright HTML report:

```bash
npm run report
```

Generate Allure report:

```bash
npm run report:allure:generate
```

Open Allure report:

```bash
npm run report:allure:open
```

## Environment Variables

This project is set up to work both locally and in GitHub Actions using the same variable names:

- `BASE_URL`
- `VALID_USER_EMAIL`
- `VALID_USER_PASSWORD`
- `INVALID_USER_EMAIL`
- `INVALID_USER_PASSWORD`

Local runs use `.env`.

GitHub Actions uses repository secrets.

## Note About Checkout Automation

The checkout process is not fully automated in this project because of an existing API issue on the TestDino demo store website. Because of that limitation, checkout-related scenarios are intentionally excluded from the suite.

## Notes

- This project is for learning, practice, and portfolio purposes.
- Test credentials should be stored in `.env` locally and GitHub Secrets in CI.
- Some tests use screenshots and reports for validation and debugging.
