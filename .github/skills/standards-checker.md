# Standards Checker Skill

This skill validates code against the project's quality and security standards.

## When to Use

Invoke this skill when reviewing or implementing code to ensure compliance with project standards.

**Log when invoked**: `🔧 Using skill: standards-checker`

## Checks

### 1. Security (OWASP Top 10)

```
CHECK: No dangerouslySetInnerHTML without DOMPurify sanitization
CHECK: No user input rendered without escaping
CHECK: No hardcoded secrets, API keys, or tokens in source files
CHECK: No eval() or Function() constructor usage
CHECK: All form submissions include CSRF protection
CHECK: No sensitive data stored in localStorage/sessionStorage without encryption
CHECK: HTTP-only cookies for authentication tokens
CHECK: Content Security Policy headers recommended
```

### 2. Code Patterns

```
CHECK: All components are functional (no class components)
CHECK: Hooks follow Rules of Hooks (top-level, React functions only)
CHECK: useEffect has proper dependency arrays
CHECK: useEffect cleanup functions present for subscriptions/timers
CHECK: No prop drilling beyond 2 levels (use context or state management)
CHECK: Error boundaries wrap critical UI sections
CHECK: Loading and error states handled for async operations
```

### 3. Code Smells

```
CHECK: No unused imports or variables
CHECK: No commented-out code blocks
CHECK: No magic numbers (use named constants)
CHECK: No functions longer than 50 lines
CHECK: No files longer than 300 lines
CHECK: Maximum nesting depth ≤ 3 levels
CHECK: No duplicate code blocks (DRY)
CHECK: No overly complex conditions (cyclomatic complexity ≤ 10)
```

### 4. Naming Conventions

```
CHECK: Components use PascalCase
CHECK: Variables and functions use camelCase
CHECK: Custom hooks prefixed with "use"
CHECK: Constants use UPPER_SNAKE_CASE
CHECK: Types and interfaces use PascalCase
CHECK: CSS classes use kebab-case
CHECK: File names match export names
CHECK: Test files use <name>.spec.ts pattern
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
