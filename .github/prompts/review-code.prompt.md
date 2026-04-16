---
mode: agent
description: Review code against project standards and produce actionable report
tools:
  - codebase
  - terminal
---

# Code Review

You are reviewing code for a React + TypeScript + Vite application.

## Input

The user will provide one of:
- A request to review the current repository
- A request to review staged/unstaged changes
- A PR link or number to review

## Instructions

1. 📋 Using instruction: `copilot-instructions`
2. 🔧 Using skill: `standards-checker`
3. 🔧 Using skill: `ac-traceability` (if Jira context is available)

4. **Review the code** against these standards:
   - **Security**: OWASP Top 10 (XSS, injection, exposed secrets, CSRF)
   - **Patterns**: Functional components, proper hooks usage, TypeScript strict
   - **Quality**: No dead code, no magic numbers, DRY, max 3 levels nesting
   - **Naming**: PascalCase, camelCase, UPPER_SNAKE as appropriate
   - **Tests**: Playwright e2e coverage for all features

5. **Produce the review report** using the standard template:
   - Summary with counts (files, critical, warnings, suggestions)
   - Critical issues with file:line and recommended fix
   - Warnings with recommendations
   - Suggestions for improvement
   - AC traceability table (if applicable)
   - Verdict: Approved / Approved with warnings / Changes requested

6. **Be specific and actionable** — every finding must include:
   - Exact file and line reference
   - Clear description of the issue
   - Recommended fix or improvement
