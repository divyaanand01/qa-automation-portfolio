# QA Automation Portfolio — Playwright + TypeScript

**Author:** Divya Sabharwal  
**Stack:** Playwright | TypeScript | GitHub Actions CI/CD  
**Live CI Status:** ![Playwright Tests](../../actions/workflows/playwright.yml/badge.svg)

---

## Overview

This repository demonstrates end-to-end QA automation skills using **Playwright** and **TypeScript**, including:

- UI automation with **Page Object Model (POM)** design pattern
- **REST API testing** using Playwright's built-in APIRequestContext
- **Cross-browser testing** (Chromium, Firefox, WebKit, Mobile)
- **CI/CD integration** via GitHub Actions (runs on push, PR, and daily schedule)
- Clean, maintainable, and purposeful test code

---

## Project Structure

```
playwright-portfolio/
├── pages/                    # Page Object Models
│   ├── LoginPage.ts          # Login page interactions & assertions
│   ├── InventoryPage.ts      # Product listing, sorting, cart management
│   └── CartPage.ts           # Shopping cart interactions & assertions
├── tests/                    # Test suites
│   ├── login.spec.ts         # Login functional tests (TC-001 to TC-006)
│   ├── inventory.spec.ts     # Product & cart tests (TC-007 to TC-019)
│   └── api.spec.ts           # REST API tests (TC-020 to TC-029)
├── utils/
│   └── testData.ts           # Test data, constants, and helper functions
├── .github/workflows/
│   └── playwright.yml        # GitHub Actions CI/CD pipeline
├── playwright.config.ts      # Playwright configuration
└── tsconfig.json             # TypeScript configuration
```

---

## Test Coverage (29 Test Cases)

| Suite | Tests | Coverage |
|---|---|---|
| Login Functional | TC-001 to TC-006 | Valid login, locked user, invalid creds, missing fields, accessibility |
| Product Inventory | TC-007 to TC-015 | Product listing, add/remove cart, sorting (A-Z, Z-A, price asc/desc) |
| Shopping Cart | TC-016 to TC-019 | Cart contents, empty cart, navigation, multiple items |
| REST API | TC-020 to TC-029 | GET, POST, PUT, PATCH, DELETE, 404, filters, headers, field validation |

---

## Tech Stack

| Tool | Purpose |
|---|---|
| **Playwright** | Browser automation and API testing |
| **TypeScript** | Strongly typed test code |
| **Page Object Model** | Maintainable, reusable page abstractions |
| **GitHub Actions** | CI/CD — runs on push, PR, and daily cron |
| **Multi-browser** | Chromium, Firefox, WebKit, Mobile Chrome |

---

## How to Run

### Prerequisites
- Node.js 18+
- npm

### Install dependencies
```bash
npm install
npx playwright install
```

### Run all tests
```bash
npm test
```

### Run with HTML report
```bash
npm run test:report
npx playwright show-report
```

### Run specific browser
```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
```

### Run specific test file
```bash
npx playwright test tests/login.spec.ts
npx playwright test tests/api.spec.ts
```

---

## CI/CD Pipeline

Tests run automatically on:
- Every **push** to `main` or `develop`
- Every **pull request** to `main` or `develop`
- **Daily at 8am UTC** (scheduled regression run)

Test reports and artifacts are uploaded for 30 days after each run.

---

## Design Principles

- **Page Object Model** — UI interactions are encapsulated in page classes, keeping tests clean and readable
- **Reusable test data** — all test users, product names, and error messages centralized in `utils/testData.ts`
- **Descriptive test IDs** — each test case numbered (TC-001 etc.) for traceability to test plans
- **Purposeful assertions** — every test asserts specific, meaningful outcomes, not just "no errors"
- **API + UI coverage** — demonstrates full-stack QA capability

---

*Built as part of Divya Sabharwal's QA Engineering portfolio.*
