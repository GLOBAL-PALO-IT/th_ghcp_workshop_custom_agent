---
name: standards-checker
description: Validates code against the project's quality and security standards defined in copilot-instructions. Use when reviewing or implementing code to ensure compliance with security, React/TypeScript patterns, naming conventions, code quality, and testing standards.
---

# Standards Checker Skill

This skill validates code against the project's quality and security standards defined in `.github/copilot-instructions.md`.

## When to Use

Invoke this skill when reviewing or implementing code to ensure compliance with project standards.

**Log when invoked**: `🔧 Using skill: standards-checker`

## Checks

### 1. Security (OWASP Top 10)

```
CHECK: Sanitize all user inputs — never render raw input
CHECK: No dangerouslySetInnerHTML without sanitization
CHECK: Use parameterized queries for any data operations
CHECK: No hardcoded API keys, tokens, or secrets in client-side code
CHECK: All form submissions include CSRF protection
```

### 2. React / TypeScript Patterns

```
CHECK: Use functional components with hooks exclusively (no class components)
CHECK: Prefer named exports over default exports for components
CHECK: No `any` types — TypeScript strict mode enforced
CHECK: Components are small and focused (single responsibility)
CHECK: Reusable logic extracted into custom hooks in src/hooks/
CHECK: Component-specific types colocated in component file; shared types in src/types/
```

### 3. Naming Conventions

```
CHECK: Components use PascalCase (e.g., UserProfile.tsx)
CHECK: Custom hooks use camelCase prefixed with "use" (e.g., useAuth.ts)
CHECK: Utilities use camelCase (e.g., formatDate.ts)
CHECK: Types and interfaces use PascalCase
CHECK: Constants use UPPER_SNAKE_CASE (e.g., MAX_RETRY_COUNT)
CHECK: CSS classes use kebab-case (e.g., user-profile)
CHECK: Git branches follow pattern: feature/<ISSUE-KEY>-<kebab-case-name>
```

### 4. Code Quality

```
CHECK: No dead code — remove unused imports, variables, and functions
CHECK: No magic numbers — use named constants
CHECK: Maximum nesting depth ≤ 3 levels
CHECK: DRY principle — extract duplicated logic into shared utilities
CHECK: Prefer early returns over deep nesting
CHECK: All functions have clear, descriptive names
```

### 5. Testing

```
CHECK: Every feature has Playwright e2e test coverage
CHECK: Tests are in tests/e2e/ directory
CHECK: Test files follow naming pattern: <feature-name>.spec.ts
CHECK: All tests pass before any commit
```

## Output Format

When this skill completes, report findings as:

```
🔧 Standards Check Complete
✅ Passed: X checks
⚠️ Warnings: X items
❌ Failed: X items

[List any failed or warning items with file:line references]
```
