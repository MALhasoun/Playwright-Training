# Playwright Training - Module 4

## Project Overview

This project was developed as part of the Playwright Training Program.

The project automates the login functionality of the SauceDemo website using Playwright and TypeScript.

The framework uses:

- Page Object Model (POM)
- Custom Fixtures
- External Test Data
- Parameterized Tests
- Playwright Configuration
- Cross-Browser Testing

Website:

https://www.saucedemo.com

---

## Project Structure

```text
Playwright-Training/
│
├── fixtures/
│   └── fixtures.ts
│
├── pages/
│   ├── LoginPage.ts
│   └── InventoryPage.ts
│
├── test-data/
│   └── loginData.ts
│
├── tests/
│   └── login.spec.ts
│
├── playwright.config.ts
├── tsconfig.json
├── package.json
├── .gitignore
└── README.md
Implemented Features
Page Object Model for Login and Inventory pages
Custom Playwright fixtures
External login test data
Parameterized negative login tests
Centralized Playwright configuration
HTML test reports
Screenshots for failed tests
Videos retained for failed tests
Trace collection on the first retry
Cross-browser testing using Chromium, Firefox, and WebKit
Test Scenarios

The following scenarios are covered:

Verify login page elements
Successful login using the standard user
Verify navigation to the inventory page
Verify products are displayed after login
Locked-out user login
Invalid username
Invalid password
Empty username
Empty password
Empty credentials
Installation

Clone the repository:

git clone https://github.com/MALhasoun/Playwright-Training.git

Open the project folder:

cd Playwright-Training

Install the project dependencies:

npm install

Install Playwright browsers:

npx playwright install
Running Tests

Run all tests:

npx playwright test

Run the login test file:

npx playwright test tests/login.spec.ts

Run tests on Chromium:

npx playwright test --project=chromium

Run tests on Firefox:

npx playwright test --project=firefox

Run tests on WebKit:

npx playwright test --project=webkit

Run tests in headed mode:

npx playwright test --headed

Run tests using Playwright UI mode:

npx playwright test --ui
HTML Report

After running the tests, open the HTML report using:

npx playwright show-report
Playwright Configuration

The project configuration includes:

Base URL: https://www.saucedemo.com
Test timeout: 30 seconds
HTML reporter
Screenshots on failure
Videos retained on failure
Trace on the first retry
One retry for failed tests
Chromium, Firefox, and WebKit projects
Test Results

The test suite was executed on:

Chromium
Firefox
WebKit

All tests passed successfully.

Final result:

42 passed
