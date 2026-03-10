# Test Automation Project

This is a TypeScript Playwright project using the Page Object Model for test automation.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running Tests

- Run all tests: `npm test`
- Run tests in headed mode: `npm run test:headed`
- Run tests with UI mode: `npm run test:ui`
- Debug tests: `npm run test:debug`
- View report: `npm run report`

## Project Structure

- `pages/`: Page Object Model classes
- `tests/`: Test files
- `playwright.config.ts`: Playwright configuration
- `tsconfig.json`: TypeScript configuration

## Best Practices

- Use Page Object Model for maintainable tests
- Keep selectors in page classes
- Use descriptive test names
- Leverage Playwright's auto-waiting capabilities