---
name: ac-traceability
description: Maps acceptance criteria to implementation code and tests to ensure complete coverage. Use after implementing a feature or during code review to verify all acceptance criteria are satisfied.
---

# AC Traceability Skill

This skill maps acceptance criteria to implementation code and tests to ensure complete coverage.

## When to Use

Invoke this skill after implementing a feature or during code review to verify all acceptance criteria are satisfied.

**Log when invoked**: `🔧 Using skill: ac-traceability`

## Process

### Step 1: Extract Acceptance Criteria
- Parse the Jira issue handoff payload or PR description for ACs
- Create a numbered list of all ACs

### Step 2: Map ACs to Code
For each AC, identify:
- **Implementation file(s)**: Which source files address this AC
- **Key function(s)**: Which functions/components implement the behavior
- **Code evidence**: A brief description of how the code satisfies the AC

### Step 3: Map ACs to Tests
For each AC, identify:
- **Test file**: Which test file covers this AC
- **Test case(s)**: Which specific test(s) verify the AC
- **Test evidence**: What the test asserts

### Step 4: Gap Analysis
- Identify any ACs without code implementation
- Identify any ACs without test coverage
- Flag any orphan tests (tests not tied to an AC)

## Output Format

```markdown
## AC Traceability Matrix

| # | Acceptance Criteria | Code | Test | Status |
|---|-------------------|------|------|--------|
| 1 | [AC description] | `src/components/Feature.tsx` → `handleAction()` | `tests/e2e/feature.spec.ts` → "should handle action" | ✅ Covered |
| 2 | [AC description] | `src/pages/Dashboard.tsx` → `DashboardPage` | ❌ Missing test | ⚠️ Needs test |
| 3 | [AC description] | ❌ Not implemented | — | ❌ Gap |

### Summary
- Total ACs: X
- Fully covered: X
- Missing tests: X
- Not implemented: X

### Gaps to Address
1. [AC #X]: [What's missing and recommendation]
```
