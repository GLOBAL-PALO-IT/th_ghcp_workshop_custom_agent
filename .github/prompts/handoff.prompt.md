---
agent: agent
description: Format and execute agent-to-agent handoff with payload
tools:
  - search/codebase
---

# Agent Handoff

You are facilitating a handoff between agents in the development workflow.

## Input

The user or calling agent will specify:
- **From agent**: The agent handing off work
- **To agent**: The agent receiving work
- **Context**: Issue key, ACs, branch, PR link, or other relevant data

## Instructions

1. 🔧 Using skill: `handoff-formatter`

2. **Identify the handoff type**:
   - **Jira Manager → React Dev**: Implementation handoff (includes issue key, ACs, summary)
   - **React Dev → Jira Manager**: Completion handoff (includes branch, PR link, AC checklist, test results)
   - **Jira Manager → Code Reviewer**: Review handoff (includes PR link, ACs, context)
   - **Code Reviewer → Jira Manager**: Close-issue handoff (includes issue key, PR link, merge status)

3. **Format the handoff payload** using the appropriate template from the `handoff-formatter` skill

4. **Validate the payload**:
   - All required fields are present
   - Issue key format is valid
   - ACs are listed (or noted as missing)
   - URLs are properly formatted

5. **Present the handoff** to the user with the formatted payload and the appropriate agent mention button

## Handoff Flow Reference

```
Jira Manager (Jira) ──[implement]──► React Dev (Engineer)
                                        │
React Dev ──────[PR created]──────► Jira Manager (status → In Review)
                                        │
Jira Manager ──────[review]─────────► Code Reviewer (Reviewer)
                                        │
Code Reviewer ──[merge]──────────► Jira Manager (status → Done 🎉)
```
