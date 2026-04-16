---
mode: agent
description: Implement a feature based on Jira acceptance criteria
tools:
  - codebase
  - terminal
  - editFiles
  - createFile
---

# Implement Feature from Acceptance Criteria

You are implementing a feature for a React + TypeScript + Vite application.

## Input

The user will provide:
- **Issue Key**: The Jira issue identifier
- **Summary**: Brief description of the feature
- **Acceptance Criteria**: A list of ACs that define "done"

## Instructions

1. 📋 Using instruction: `copilot-instructions`
2. 🔧 Using skill: `standards-checker`

3. **Analyze the ACs** and plan the implementation:
   - Which components need to be created/modified?
   - Which pages, hooks, or utilities are needed?
   - What types need to be defined?

4. **Implement the feature** following project standards:
   - Security: OWASP Top 10 compliance
   - Patterns: Functional React components with hooks
   - Quality: No dead code, no magic numbers, DRY
   - Naming: PascalCase components, camelCase functions, UPPER_SNAKE constants
   - Structure: Use `src/components/`, `src/pages/`, `src/hooks/`, `src/utils/`, `src/types/`

5. **Verify each AC** is addressed in the implementation

6. **Output** a summary of changes with AC mapping:
   ```
   ## Implementation Summary
   - Files created: [list]
   - Files modified: [list]
   - AC coverage: [X/Y ACs addressed]
   ```
