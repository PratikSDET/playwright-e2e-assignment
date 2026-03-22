Project Overview

This project demonstrates end-to-end (E2E) test automation using Playwright for the application: "https://www.saucedemo.com/"
The framework is designed using Page Object Model (POM) with a focus on scalability, reusability, and maintainability.

Tech Stack

1.  Playwright
2.  TypeScript
3.  Node.js

# Folder Structuring of Project

playwright-e2e-assignment/
│
├── pages/ # Page Object Model files
├── tests/ # Test cases
│ ├── login/
│ ├── product/
│ ├── cart/
│ ├── checkout/
│
├── utils/ # Reusable utilities and Testdata
├── screenshots/ # Execution screenshots
│
├── playwright.config.ts
├── package.json
└── README.md

# Test Cases

A total of 30 test cases are implemented covering:

- Login TestCases
- Product TestCases
- Checkout TestCases
- Cart TestCases
- EdgeCase TestCases

# Command to Run Test cases

How to Run Tests

1. Install dependencies
   npm install
2. Run all tests
   npx playwright test
3. Run tests in UI mode (optional)
   npx playwright test --headed

# Reports

Execution Report :  
 Command : npx playwright show-report --port=9330
And Open Html Report

# Execution Screenshot

Screenshots
Test Summary : reports-summary.png
Test Details : test-detsils.png

# AI used

Agentic AI Usage :

    * Generated test scenarios using AI
    * Created Playwright scripts with AI assistance
    * Improved test coverage and edge cases
    * Refactored code for reusability and maintainability

# Framework Details

Framework Highlights :

    * Page Object Model (POM) design
    * Reusable and modular code structure
    * Data-driven testing using JSON
    * HTML reporting with Playwright
    * Screenshot & video capture on failure
    * Scalable for future enhancements
