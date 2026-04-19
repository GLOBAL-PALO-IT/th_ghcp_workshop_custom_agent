# GitHub Copilot Custom Agent Demo

A demo project showcasing **3 coordinated GitHub Copilot custom agents** that manage a full development lifecycle: from Jira issue → implementation → code review → merge.

## Agents

| Agent | Name | Role |
|-------|------|------|
| 🎯 Jira Agent | **Jira Manager** | Manages Jira issues, confirms implementation, updates status, orchestrates handoffs |
| ⚡ React Engineer | **React Dev** | Implements features from Jira ACs, writes tests, creates PRs |
| 🔍 Code Reviewer | **Code Reviewer** | Reviews code against standards, manages merge flow |

## Workflow

```
Jira Manager → React Dev → Jira Manager → Code Reviewer → Jira Manager
   (Jira)    (Implement)  (In Review)     (Review+Merge)    (Done 🎉)
```

1. **Jira Manager** retrieves a Jira issue, asks if you want to implement it, sets status to In Progress, and hands off to React Dev
2. **React Dev** creates a feature branch (with issue key in name), implements the feature, writes Playwright e2e tests, waits for "ยืนยัน" confirmation, commits, and creates a PR
3. **Jira Manager** updates the Jira status to In Review
4. **Code Reviewer** reviews the PR against quality standards, merges (with explicit user confirmation), then hands back to Jira Manager
5. **Jira Manager** updates the Jira status to Done — issue closed 🎉

## Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Testing**: Playwright (e2e)
- **Linting**: ESLint with TypeScript support
- **Source Control**: Git with PRs targeting `main`

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+
- VS Code with GitHub Copilot extension (Chat enabled)

### Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install chromium

# Start development server
npm run dev
```

### Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `npm run test:e2e` | Run Playwright e2e tests |

### MCP Configuration

The project uses two MCP remote servers configured in `.vscode/mcp.json`:

- **Atlassian MCP** (`https://mcp.atlassian.com/v1/mcp`) — for Jira operations (Jira Manager)
- **GitHub Copilot Insiders MCP** (`https://api.githubcopilot.com/mcp/insiders`) — for Git/PR operations (React Dev, Code Reviewer)

> ⚠️ **Demo only**: Credentials are provided as placeholders. In production, use environment variables and never commit secrets.

## Using the Agents

### Talk to Jira Manager (Jira)
```
@jira-manager List open issues in the current sprint
@jira-manager Show me details for PROJ-123
```

### Talk to React Dev (Engineer)
```
@react-dev Implement the feature from PROJ-123
```

### Talk to Code Reviewer (Reviewer)
```
@code-reviewer Review the current PR
@code-reviewer Review my uncommitted changes
```

## Project Structure

```
├── .github/
│   ├── copilot-instructions.md    # Global Copilot instructions
│   ├── agents/                    # Agent definitions
│   │   ├── jira-manager.md        # Jira Agent
│   │   ├── react-dev.md           # React Engineer Agent
│   │   └── code-reviewer.md       # Code Review Agent
│   ├── prompts/                   # Reusable prompts
│   │   ├── implement-feature.prompt.md
│   │   ├── review-code.prompt.md
│   │   ├── create-tests.prompt.md
│   │   └── handoff.prompt.md
│   └── skills/                    # Shared agent skills
│       ├── standards-checker.md
│       ├── ac-traceability.md
│       └── handoff-formatter.md
├── src/                           # React application source
│   ├── components/                # Shared components
│   ├── pages/                     # Page components
│   ├── hooks/                     # Custom hooks
│   ├── utils/                     # Utility functions
│   └── types/                     # TypeScript types
├── tests/e2e/                     # Playwright e2e tests
├── docs/plan.md                   # Implementation plan
└── package.json
```

## Documentation

- [Implementation Plan](docs/plan.md) — Full project plan with phases, contracts, and verification checklist
