# Three-Agent GitHub Copilot Custom Agent Demo — Implementation Plan

## 1. Project Overview

Build a GitHub Copilot Custom Agent demo with **3 coordinated agents** connected via MCP HTTP remotes, featuring explicit handoff checkpoints and confirmation gates.

| Agent | Display Name | Responsibility |
|-------|-------------|----------------|
| Jira Agent | **Jira Manager** | List/get/update Jira issues, confirm implementation intent, manage status transitions (In Progress / In Review / Done), hand over to engineer |
| React Engineer Agent | **React Dev** | Create feature branch with issue key, implement from Jira ACs, enforce quality standards, run Playwright e2e, commit (requires "ยืนยัน"), create PR, hand back to Jira for status update |
| Review Code Agent | **Code Reviewer** | Review repo/unstaged/staged/PR code against standards, produce actionable report, merge with user confirmation, hand back to Jira Manager to close issue |

---

## 2. Workflow State Machine

```
┌──────────┐   Jira Manager   ┌─────────────┐   React Dev Agent      ┌───────────┐
│ Backlog  │ ──────────────► │ In Progress │ ──────────────────► │ In Review │
└──────────┘  (user confirms) └─────────────┘  (PR created)       └───────────┘
                                                                       │
                                                          Code Reviewer Agent
                                                                       │
                                                                       ▼
                                                                 ┌──────────┐
                                                                 │  Merged  │
                                                                 └──────────┘
                                                                       │
                                                            Jira Manager Agent
                                                                       │
                                                                       ▼
                                                                 ┌──────────┐
                                                                 │   Done   │
                                                                 └──────────┘
```

### State Transitions

| From | To | Owner | Trigger | Payload |
|------|----|-------|---------|---------|
| Backlog | In Progress | Jira Manager | User confirms "implement this feature" | Issue key, AC list, issue summary |
| In Progress | In Review | React Dev | PR created successfully | Issue key, branch name, PR link, AC checklist |
| In Review | Merged | Code Reviewer | User confirms merge after review passes | PR link, review summary, merge confirmation |
| Merged | Done | Jira Manager | Code Reviewer hands off after merge | Issue key, PR link, merge status |

---

## 3. Handoff Contracts

### 3.1 Jira Manager → React Dev

**Pre-conditions:**
- User selects a Jira issue
- Jira Manager asks: "Do you want to implement this feature?"
- User confirms → Jira Manager updates Jira status to **In Progress**
- Jira Manager presents **[Hand over to React Dev]** button

**Payload:**
```json
{
  "issueKey": "PROJ-123",
  "summary": "Add user authentication",
  "acceptanceCriteria": ["AC1: ...", "AC2: ..."],
  "priority": "High",
  "assignee": "current-user"
}
```

### 3.2 React Dev → Jira Manager (return)

**Pre-conditions:**
- All ACs implemented and verified
- All Playwright e2e tests pass
- User typed **"ยืนยัน"** to confirm commit
- PR created via GitHub MCP

**Payload:**
```json
{
  "issueKey": "PROJ-123",
  "branchName": "feature/PROJ-123-add-user-authentication",
  "prLink": "https://github.com/org/repo/pull/42",
  "acChecklist": [{"ac": "AC1", "status": "passed"}, {"ac": "AC2", "status": "passed"}],
  "testSummary": {"total": 5, "passed": 5, "failed": 0}
}
```

Jira Manager then updates Jira status to **In Review**.

### 3.3 Code Reviewer → Merge → Jira Manager (Done)

**Pre-conditions:**
- Review report generated with actionable findings
- All critical issues resolved
- User explicitly confirms merge

**Payload:**
```json
{
  "prLink": "https://github.com/org/repo/pull/42",
  "reviewSummary": {"critical": 0, "warnings": 2, "suggestions": 5},
  "mergeConfirmation": true
}
```

**Post-merge:** Code Reviewer extracts the Jira issue key from the PR title (`[PROJ-123]`), branch name (`feature/PROJ-123-*`), or commit message (`feat(PROJ-123):`), then hands off to Jira Manager to update the issue status to **Done**.

### Issue Key Traceability

The issue key is embedded in **3 redundant layers** so it is never lost:

| Layer | Pattern | Example |
|-------|---------|--------|
| Branch name | `feature/<ISSUE-KEY>-<name>` | `feature/PROJ-123-add-user-auth` |
| PR title | `[ISSUE-KEY] <summary>` | `[PROJ-123] Add user authentication` |
| Commit message | `feat(<ISSUE-KEY>): <summary>` | `feat(PROJ-123): add user authentication` |

Extraction priority: PR title → branch name → commit message. Issue key regex: `[A-Z]{1,4}-\d+`.

---

## 4. Safety Gates

| Gate | Condition | Enforcement |
|------|-----------|-------------|
| Commit Gate | User must type **"ยืนยัน"** | React Dev will not commit until exact match received |
| Merge Gate | User must explicitly confirm merge | Code Reviewer will not merge until explicit confirmation |
| Implementation Confirmation | User must confirm before Jira status changes | Jira Manager asks before updating issue status |

---

## 5. Quality Standards (Enforced by React Dev & Code Reviewer)

- **Security**: OWASP Top 10 awareness (XSS, injection, CSRF, auth issues)
- **Code Patterns**: Consistent React patterns (hooks, component composition, proper state management)
- **Code Smells**: No dead code, no magic numbers, no deeply nested logic, DRY principle
- **Naming Conventions**: camelCase for variables/functions, PascalCase for components/types, UPPER_SNAKE for constants
- **AC Traceability**: Every acceptance criterion must map to implemented code and at least one test
- **Test Completeness**: All features must have Playwright e2e coverage; tests must pass before commit

---

## 6. Repository Structure

```
th_ghcp_workshop_custom_agent/          # Repository root
├── .github/
│   ├── copilot-instructions.md         # Global custom instructions for Copilot
│   ├── agents/
│   │   ├── jira-manager.md              # Jira Agent definition
│   │   ├── react-dev.md                 # React Engineer Agent definition
│   │   └── code-reviewer.md             # Review Code Agent definition
│   ├── prompts/
│   │   ├── implement-feature.prompt.md # Reusable prompt: implement from AC
│   │   ├── review-code.prompt.md       # Reusable prompt: code review
│   │   ├── create-tests.prompt.md      # Reusable prompt: generate e2e tests
│   │   └── handoff.prompt.md           # Reusable prompt: agent handoff
│   └── skills/
│       ├── standards-checker.md        # Shared skill: quality/security check
│       ├── ac-traceability.md          # Shared skill: AC verification
│       └── handoff-formatter.md        # Shared skill: format handoff payload
├── .vscode/
│   ├── settings.json                   # Workspace settings
│   └── mcp.json                        # MCP server configuration
├── docs/
│   └── plan.md                         # This plan document
├── src/
│   ├── main.tsx                        # Application entry point
│   ├── App.tsx                         # Root component
│   ├── App.css                         # Root styles
│   ├── index.css                       # Global styles
│   ├── vite-env.d.ts                   # Vite type declarations
│   ├── components/                     # Shared React components
│   │   └── .gitkeep
│   ├── pages/                          # Page-level components
│   │   └── .gitkeep
│   ├── hooks/                          # Custom React hooks
│   │   └── .gitkeep
│   ├── utils/                          # Utility functions
│   │   └── .gitkeep
│   └── types/                          # TypeScript type definitions
│       └── .gitkeep
├── public/
│   └── vite.svg                        # Default Vite asset
├── tests/
│   └── e2e/
│       └── example.spec.ts             # Example Playwright test
├── index.html                          # Vite HTML entry
├── package.json                        # Project dependencies & scripts
├── tsconfig.json                       # TypeScript configuration
├── tsconfig.app.json                   # App-specific TS config
├── tsconfig.node.json                  # Node/Vite TS config
├── vite.config.ts                      # Vite configuration
├── playwright.config.ts                # Playwright configuration
├── eslint.config.js                    # ESLint configuration
└── README.md                           # Setup, usage, and workshop guide
```

---

## 7. MCP Configuration

### 7.1 Atlassian MCP (for Jira Manager)

- **Endpoint**: `https://mcp.atlassian.com/v1/mcp`
- **Transport**: HTTP remote (streamable)
- **Purpose**: Jira issue CRUD operations

### 7.2 GitHub Copilot Insiders MCP (for React Dev & Code Reviewer)

- **Endpoint**: `https://api.githubcopilot.com/mcp/insiders`
- **Transport**: HTTP remote (streamable)
- **Purpose**: Git operations, PR creation, PR review, merge

### 7.3 Credential Policy (Demo)

> ⚠️ **Demo only**: MCP credentials are provided as inline placeholders in `.vscode/mcp.json`. In production environments, use environment variables and never commit secrets.

---

## 8. Agent Specifications

### 8.1 Jira Manager (Jira Agent)

**Capabilities:**
- List Jira issues with filters (status, assignee, sprint)
- Get issue details including ACs, description, priority
- Update issue status (Backlog → In Progress → In Review)
- Ask user for implementation confirmation before status change
- Present handoff button to React Dev with full issue payload
- Receive handoff back from React Dev to update status to In Review

**Skills Used:** `standards-checker`, `ac-traceability`, `handoff-formatter`

**MCP Tools:** Atlassian MCP (`https://mcp.atlassian.com/v1/mcp`)

### 8.2 React Dev (React Engineer Agent)

**Workflow Steps:**
1. Receive handoff payload from Jira Manager (issue key, ACs, summary)
2. Create branch `feature/<ISSUE-KEY>-<kebab-case-feature-name>` from `main`
3. Implement feature following:
   - Jira acceptance criteria (all ACs must be satisfied)
   - OWASP security standards
   - React/TypeScript best practices
   - Clean code (no smells, proper naming, DRY)
4. Verify all ACs are met with code evidence
5. Write Playwright e2e tests covering all features
6. Run tests — if any fail, fix and re-run until all pass
7. Present code diff for user review
8. Wait for user to type **"ยืนยัน"** to confirm commit
9. Commit code to feature branch
10. Create Pull Request targeting `main` via GitHub MCP
11. Hand back to Jira Manager with PR link to update Jira status to **In Review**

**Skills Used:** `standards-checker`, `ac-traceability`, `handoff-formatter`

**MCP Tools:** GitHub Copilot Insiders MCP (`https://api.githubcopilot.com/mcp/insiders`)

### 8.3 Code Reviewer (Review Code Agent)

**Review Modes:**
- **Current repo**: Review all changes in the working directory
- **Unstaged/staged changes**: Review uncommitted modifications
- **Pull Request**: Review a specific PR by link or number

**Review Standards:**
- OWASP Top 10 security checks
- React/TypeScript patterns and best practices
- Code smell detection
- Naming convention compliance
- AC traceability (if Jira context available)
- Test coverage assessment

**Report Template:**
```
## Code Review Report — [scope]

### Summary
- Files reviewed: X
- Critical issues: X
- Warnings: X  
- Suggestions: X

### Critical Issues 🔴
- [file:line] Description and recommended fix

### Warnings 🟡
- [file:line] Description and recommended fix

### Suggestions 💡
- [file:line] Description

### AC Traceability (if applicable)
| AC | Status | Evidence |
|----|--------|----------|

### Verdict
✅ Approved / ⚠️ Approved with warnings / ❌ Changes requested
```

**Merge Flow:**
1. Generate review report
2. If verdict is ✅ or ⚠️, ask user for explicit merge confirmation
3. On confirmation, merge PR via GitHub MCP
4. Report merge status

**Skills Used:** `standards-checker`, `ac-traceability`, `handoff-formatter`

**MCP Tools:** GitHub Copilot Insiders MCP (`https://api.githubcopilot.com/mcp/insiders`)

---

## 9. Shared Assets

### 9.1 Skills (callable by all agents)

| Skill | Purpose |
|-------|---------|
| `standards-checker` | Validate code against OWASP, naming, patterns, smell rules |
| `ac-traceability` | Map ACs to implemented code and tests |
| `handoff-formatter` | Format consistent handoff payloads between agents |

### 9.2 Reusable Prompts

| Prompt | Purpose |
|--------|---------|
| `implement-feature` | Guide feature implementation from AC list |
| `review-code` | Structured code review with report template |
| `create-tests` | Generate Playwright e2e tests for features |
| `handoff` | Agent-to-agent transition with payload |

### 9.3 Logging Requirement

When any agent invokes a skill or custom instruction, it **must** log in the chat output:
```
🔧 Using skill: [skill-name]
📋 Using instruction: [instruction-name]
```

---

## 10. Implementation Phases

### Phase 1: Foundation ✅
- [x] Define plan and architecture
- [x] Scaffold React + TypeScript + Vite at repo root
- [x] Configure MCP remotes in `.vscode/mcp.json`
- [x] Create global custom instructions (`.github/copilot-instructions.md`)

### Phase 2: Agent Assets ✅
- [x] Create Jira Manager agent definition (`.github/agents/jira-manager.md`)
- [x] Create React Dev agent definition (`.github/agents/react-dev.md`)
- [x] Create Code Reviewer agent definition (`.github/agents/code-reviewer.md`)

### Phase 3: Shared Skills & Prompts ✅
- [x] Create `standards-checker` skill
- [x] Create `ac-traceability` skill
- [x] Create `handoff-formatter` skill
- [x] Create reusable prompt files

### Phase 4: Playwright Setup ✅
- [x] Install and configure Playwright
- [x] Create example e2e test structure

### Phase 5: Documentation ✅
- [x] Write README with setup and workshop guide
- [x] Finalize plan.md with verified structure

---

## 11. Verification Checklist

- [ ] Root layout: `src/` exists at repository root (not nested)
- [ ] Both MCP remotes configured in `.vscode/mcp.json`
- [ ] Jira Manager asks confirmation before status change, sets In Progress, provides handoff button
- [ ] React Dev creates `feature/*` branch, implements ACs, runs e2e, requires "ยืนยัน" before commit
- [ ] PR creation works through GitHub MCP; Jira returns to In Review
- [ ] After merge, Code Reviewer extracts issue key and hands to Jira Manager for Done status
- [ ] Code Reviewer report template consistent across all review modes
- [ ] Merge blocked until explicit user confirmation
- [ ] Chat logs skill/instruction usage when invoked
- [ ] End-to-end demo runs from issue selection through PR + review + merge

---

## 12. Decisions Log

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Number of agents | 3 (Jira Manager, React Dev, Code Reviewer) | Covers full dev lifecycle |
| Base branch | `main` | Standard default |
| Tech stack | React + TypeScript + Vite | Modern, fast DX |
| Commit gate | User types "ยืนยัน" | Explicit Thai-language confirmation |
| Merge gate | Explicit user confirmation | Safety for shared branches |
| MCP credentials | Inline placeholders for demo | Workshop convenience; noted as non-production |
| Project root | React app at repo root (`src/` directly) | No nested app folder per requirement |
| Agent naming | Simple, readable display names | Jira Manager, React Dev, Code Reviewer |

---

## 13. Failure & Retry Pathways

| Failure | Recovery |
|---------|----------|
| Jira status update fails | Retry once, then report error and suggest manual update |
| PR creation fails | Retry once, show error details, suggest manual PR creation |
| Playwright tests fail | Auto-fix loop: diagnose failure → fix code → re-run (max 3 iterations) |
| Review finds critical issues | Block merge, list required fixes, allow re-review after changes |
| MCP connection timeout | Report connection issue, suggest checking MCP config |
