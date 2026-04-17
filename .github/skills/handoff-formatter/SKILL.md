---
name: handoff-formatter
description: Formats consistent handoff payloads between agents to ensure smooth workflow transitions. Use when transitioning work between Jira Manager, React Dev, and Code Reviewer agents.
---

# Handoff Formatter Skill

This skill formats consistent handoff payloads between agents to ensure smooth workflow transitions.

## When to Use

Invoke this skill when transitioning work between agents (Jira Manager → React Dev → Jira Manager → Code Reviewer → Jira Manager).

**Log when invoked**: `🔧 Using skill: handoff-formatter`

## Handoff Templates

### Jira Manager → React Dev

```markdown
## 🔄 Handoff: Jira Manager → React Dev

**Timestamp**: [ISO datetime]
**Issue Key**: [PROJ-XXX]
**Summary**: [Issue title]
**Priority**: [Critical/High/Medium/Low]
**Status**: In Progress ✅

### Acceptance Criteria
- [ ] AC1: [description]
- [ ] AC2: [description]
- [ ] AC3: [description]

### Technical Context
[Relevant technical notes, constraints, or dependencies from the issue]

### Expected Deliverables
- Feature branch: `feature/<ISSUE-KEY>-<kebab-case-name>`
- Implementation satisfying all ACs
- Playwright e2e tests for all ACs
- Pull Request targeting `main`

---
*Hand over to @react-dev to begin implementation*
```

### React Dev → Jira Manager (return)

```markdown
## 🔄 Handoff: React Dev → Jira Manager

**Timestamp**: [ISO datetime]
**Issue Key**: [PROJ-XXX]
**Branch**: `feature/<name>`
**PR Link**: [URL]

### AC Completion
- [x] AC1: [description] — Implemented in `file.tsx`
- [x] AC2: [description] — Implemented in `file.tsx`
- [x] AC3: [description] — Implemented in `file.tsx`

### Test Summary
| Metric | Value |
|--------|-------|
| Total tests | X |
| Passed | X |
| Failed | 0 |

### Files Changed
- `src/components/Feature.tsx` (new)
- `src/pages/FeaturePage.tsx` (new)
- `tests/e2e/feature.spec.ts` (new)

---
*Hand over to @jira-manager to update Jira status to In Review*
```

### Jira Manager/User → Code Reviewer

```markdown
## 🔄 Handoff: Review Request

**Timestamp**: [ISO datetime]
**Review Mode**: [Repo/Changes/PR]
**Issue Key**: [PROJ-XXX] (if applicable)
**PR Link**: [URL] (if PR review)

### Context
[Brief description of what to review and any focus areas]

### ACs to Verify (if applicable)
- AC1: [description]
- AC2: [description]

---
*Hand over to @code-reviewer for code review*
```

### Code Reviewer → Jira Manager (after merge)

```markdown
## 🔄 Handoff: Code Reviewer → Jira Manager

**Timestamp**: [ISO datetime]
**Issue Key**: [PROJ-XXX]
**PR Link**: [URL]
**PR Number**: #XX
**Merge Status**: ✅ Merged to `main`

### Review Summary
| Metric | Count |
|--------|-------|
| Critical issues | 0 |
| Warnings | X |
| Suggestions | X |

### Action Required
Please update Jira issue **[PROJ-XXX]** status to **Done** to close the issue.

---
*Hand over to @jira-manager to close the issue*
```

## Rules

- **Always** include a timestamp
- **Always** include the issue key when available
- **Always** use the exact template format for consistency
- **Never** omit the AC section — if no ACs exist, note "No ACs provided"
- Include relevant file paths and code references where applicable
