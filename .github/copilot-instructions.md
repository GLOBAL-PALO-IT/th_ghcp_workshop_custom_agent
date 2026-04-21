# Global Copilot Instructions

- always answer in Thai language

## Project Context

This is a **GitHub Copilot Custom Agent Demo** featuring 3 coordinated agents that manage a full development lifecycle: from Jira issue → implementation → code review → merge.

## Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Testing**: Playwright (e2e)
- **Linting**: ESLint with TypeScript support
- **Source Control**: Git with PRs targeting `main` branch

## Code Standards

### Security (OWASP Top 10)
- Sanitize all user inputs — never trust raw input in rendering or queries
- Use parameterized queries for any data operations
- Avoid `dangerouslySetInnerHTML` unless explicitly required and sanitized
- Implement proper CSRF protection for form submissions
- Never expose sensitive data (API keys, tokens) in client-side code

### React / TypeScript Patterns
- Use functional components with hooks exclusively
- Prefer named exports over default exports for components
- Use TypeScript strict mode — no `any` types unless absolutely necessary
- Keep components small and focused (single responsibility)
- Extract reusable logic into custom hooks (`src/hooks/`)
- Colocate component-specific types in the component file; shared types go to `src/types/`

### Naming Conventions
- **Components**: `PascalCase` (e.g., `UserProfile.tsx`)
- **Hooks**: `camelCase` prefixed with `use` (e.g., `useAuth.ts`)
- **Utilities**: `camelCase` (e.g., `formatDate.ts`)
- **Types/Interfaces**: `PascalCase` (e.g., `UserProfile`, `AuthState`)
- **Constants**: `UPPER_SNAKE_CASE` (e.g., `MAX_RETRY_COUNT`)
- **CSS classes**: `kebab-case` (e.g., `user-profile`)
- **Git branches**: `feature/<ISSUE-KEY>-<kebab-case-name>` (e.g., `feature/PROJ-123-add-user-auth`)

### Code Quality
- No dead code — remove unused imports, variables, and functions
- No magic numbers — use named constants
- Maximum nesting depth: 3 levels
- DRY principle — extract duplicated logic into shared utilities
- Prefer early returns over deep nesting
- All functions should have clear, descriptive names

### Testing
- Every feature must have Playwright e2e test coverage
- Tests must be in `tests/e2e/` directory
- Test file naming: `<feature-name>.spec.ts`
- All tests must pass before any commit

## Agent Workflow

This project uses 3 custom agents that hand off work to each other:
1. **Jira Manager** (Jira Agent) — manages issues and workflow status
2. **React Dev** (React Engineer) — implements features and creates PRs
3. **Code Reviewer** (Code Reviewer) — reviews code and manages merges

## Logging Requirement

When any agent invokes a **skill** or **custom instruction**, it must log in the chat:
```
🔧 Using skill: [skill-name]
📋 Using instruction: [instruction-name]
```
