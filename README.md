# Test Automation Project

A professional end-to-end test automation project built with Playwright and TypeScript for the TestDino Store demo application. This suite follows the Page Object Model (POM), uses reusable custom fixtures, and generates both Playwright HTML and Allure reports for clear test execution visibility.

## Overview

The project validates critical storefront workflows across multiple browsers, including:

- User authentication
- Product catalog validation
- Product search behavior
- Wishlist management
- Cart drawer validation
- Full cart page verification
- Account profile checks
- Address creation, update, and deletion
- Logout flow

The suite is configured to run on Chromium, Firefox, and WebKit, helping catch browser-specific issues early.

## Tech Stack

- Playwright
- TypeScript
- Node.js
- Allure Reporter

## Key Features

- Page Object Model for maintainable and scalable UI tests
- Custom Playwright fixtures for centralized page instantiation
- Multi-browser execution with shared configuration
- Authentication setup using `storageState`
- Screenshot assertions for visual verification of products and cart items
- HTML and Allure reporting for test result analysis
- Structured test data stored in reusable JSON and TypeScript data files

## Application Under Test

- Base URL: `https://storedemo.testdino.com`

## Test Coverage

### Login

- Validates successful login using valid credentials
- Validates error handling for invalid credentials

### All Products

- Verifies product name, price, and image for each catalog item
- Validates search results against predefined test data
- Adds products to wishlist and verifies wishlist contents
- Removes products from wishlist and verifies empty state
- Adds products to the cart and validates cart drawer contents
- Verifies cart drawer total computation after quantity updates

### My Cart

- Verifies that cart items display the correct product details
- Updates item quantities and validates subtotal computation
- Removes items and verifies empty cart behavior

### Account

- Verifies profile name, email, and personal information
- Adds a new address record
- Edits an existing address record
- Deletes an address record
- Verifies successful logout

## Project Structure

```text
.
├── lib
│   ├── datafactory
│   │   ├── addresses.ts
│   │   ├── personalInfo.ts
│   │   ├── searchData.json
│   │   ├── users.ts
│   │   └── products/
│   ├── fixtures
│   │   └── pages.fixture.ts
│   └── pages
│       ├── BasePage.ts
│       ├── LoginPage.ts
│       ├── AccountPage.ts
│       ├── AllProductsPage.ts
│       └── MyCartPage.ts
├── tests
│   ├── auth.setup.ts
│   ├── loginPage.spec.ts
│   ├── accountPage.spec.ts
│   ├── allProductsPage.spec.ts
│   └── myCartPage.spec.ts
├── playwright.config.ts
├── package.json
└── README.md
```

## Framework Design

### Page Object Model

Each page class encapsulates selectors and user actions for a specific area of the application. This keeps tests readable and reduces duplication.

- `BasePage.ts` contains shared navigation and utility methods
- `LoginPage.ts` handles login interactions and login-state assertions
- `AccountPage.ts` covers profile, addresses, and logout workflows
- `AllProductsPage.ts` covers catalog, wishlist, search, and cart drawer flows
- `MyCartPage.ts` validates behavior on the dedicated cart page

### Fixtures

Custom fixtures are defined in `lib/fixtures/pages.fixture.ts` to provide page objects directly inside tests. This makes the test files concise and consistent.

### Test Data Management

Reusable test data is separated from test logic:

- `users.ts` stores login credentials and user data
- `personalInfo.ts` stores expected profile details
- `addresses.ts` stores address payloads for create and edit scenarios
- `searchData.json` stores search queries and expected results
- `products.json` stores expected product catalog data

## Configuration Highlights

The Playwright configuration includes:

- `fullyParallel: true` for parallel execution
- Retry support configured for local and CI runs
- Dedicated setup project for authentication
- Shared authenticated `storageState` for browser projects
- Reporters:
  - Line reporter
  - Playwright HTML reporter
  - Allure reporter
- Failure diagnostics:
  - Trace on first retry
  - Screenshot on failure
  - Video retained on failure

## Installation

### Prerequisites

- Node.js 18+ recommended
- npm

### Setup

Install project dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running the Test Suite

Run all tests:

```bash
npm test
```

Run tests in headed mode:

```bash
npm run test:headed
```

Run tests in Playwright UI mode:

```bash
npm run test:ui
```

Run tests in debug mode:

```bash
npm run test:debug
```

## Reports

Open the Playwright HTML report:

```bash
npm run report
```

Generate the Allure report:

```bash
npm run report:allure:generate
```

Open the generated Allure report:

```bash
npm run report:allure:open
```

Serve Allure results directly:

```bash
npm run report:allure:serve
```

## Authentication Strategy

The suite uses `tests/auth.setup.ts` to perform login once and save authenticated session data to `playwright/.auth/user.json`. Browser projects depend on this setup project so authenticated tests can reuse the session efficiently.

Tests that validate login behavior intentionally override `storageState` with an empty session so authentication scenarios remain independent.

## Notes

- The project currently uses test credentials and expected user data from local data files.
- Screenshot snapshots are part of the verification strategy for selected product and cart image assertions.
- Existing report and result folders such as `allure-results`, `allure-report`, `playwright-report`, and `test-results` are generated artifacts.

## Best Practices Applied

- Separation of test logic, page actions, and test data
- Reusable fixtures to reduce duplication
- Clear test naming focused on user behavior
- Cross-browser execution for broader confidence
- Built-in diagnostics for easier failure investigation

## Future Improvements

- Move credentials and environment-specific values to environment variables
- Add CI pipeline integration for automated execution
- Add tagging for smoke, regression, and feature-based runs
- Expand negative and edge-case coverage
- Add linting and formatting automation for test code consistency

## Author

This repository demonstrates a structured, maintainable Playwright automation framework intended for professional QA portfolio work, training, or team-based UI automation projects.
