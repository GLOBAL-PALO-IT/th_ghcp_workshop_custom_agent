---
mode: agent
description: Generate Playwright e2e tests for implemented features
tools:
  - codebase
  - terminal
  - editFiles
  - createFile
---

# Create Playwright E2E Tests

You are generating end-to-end tests using Playwright for a React + TypeScript + Vite application.

## Input

The user will provide:
- **Feature description** or **Acceptance Criteria** to test
- Optionally, specific files to test against

## Instructions

1. 📋 Using instruction: `copilot-instructions`

2. **Analyze the feature** and identify test scenarios:
   - Happy path for each AC
   - Edge cases (empty states, boundary values, invalid input)
   - Error states (network failures, validation errors)
   - User interaction flows (clicks, form fills, navigation)

3. **Create test file(s)** in `tests/e2e/<feature-name>.spec.ts`

4. **Follow Playwright best practices**:
   - Use `test.describe` for grouping related tests
   - Use meaningful test names that describe the expected behavior
   - Use page object patterns for complex pages
   - Use `expect` assertions for all verifications
   - Use `test.beforeEach` for common setup
   - Prefer user-facing selectors (role, text, label) over CSS selectors
   - Add appropriate waits for async operations

5. **Map tests to ACs** — each AC should have at least one test:
   ```
   // AC1: User can see the login form
   test('should display login form with email and password fields', ...)
   
   // AC2: User can submit credentials
   test('should submit login form and redirect to dashboard', ...)
   ```

6. **Output** a summary:
   ```
   ## Test Summary
   - Test file: tests/e2e/<name>.spec.ts
   - Total tests: X
   - ACs covered: X/Y
   - Edge cases: X
   ```
