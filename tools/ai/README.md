# AI Agents (Vendor-Agnostic)

This repo ships standardized prompts, context packs, and guardrails so AI coding agents produce **consistent** results across **GitHub Copilot CLI**, **Claude Code**, and **Gemini CLI**.

## Quick Use

```bash
# 1) Build the context pack (lightweight concatenation + snapshot)
./tools/ai/scripts/context-pack.sh

# 2) Use with your CLI of choice

# GitHub Copilot CLI
cat .ai/context-pack.md | gh copilot --prompt-file -

# Claude Code (anthropic CLI)
cat .ai/context-pack.md | anthropic prompt \
  --model "${ANTHROPIC_MODEL:-claude-3-5-sonnet}" \
  --system-file tools/ai/prompts/coder.system.md \
  --input -

# Gemini CLI (example; use your wrapper)
cat .ai/context-pack.md | genai prompt \
  --model "${GEMINI_MODEL:-gemini-1.5-pro}" \
  --system-file tools/ai/prompts/coder.system.md \
  --input -
```

Tip: Add shell aliases in your dotfiles that always include `tools/ai/prompts/*` and `.ai/context-pack.md`.

### Agents

- Coder Agent: feature scaffolding, refactors, tests. See `prompts/coder.*`.
- DevOps Agent: CI/CD, containers, release flows. See `prompts/devops.*`.

### Guardrails

- All changes must compile, pass typecheck, and run tests.
- Use Zod at network boundaries, keep OAuth2/OIDC PKCE flows intact.
- Respect security: never commit secrets.

### Acceptance Check

PRs should satisfy `tools/ai/actions/pr-review.md`.
