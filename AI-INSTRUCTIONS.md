# AI Enablement Guide

This repo ships a vendor-agnostic AI toolkit under `tools/ai`. Follow the steps below to bootstrap your environment, generate the shared context, and run coding/DevOps agents consistently.

## 1. Prerequisites

- **Node.js 20+** (already required by the repo)
- **pnpm 9** (`npm i -g pnpm`)
- **Git CLI with Bash** (Git Bash, WSL, or macOS/Linux shell) for running the helper scripts
- Optional CLIs (install the ones you plan to use):
  - [GitHub Copilot CLI](https://github.com/github/copilot-cli)
  - [Anthropic CLI](https://github.com/anthropics/anthropic-cli) for Claude Code
  - Your Gemini CLI wrapper (`genai` in the examples)

## 2. Generate the Context Pack

The context pack is a curated snapshot of repository structure plus the standardized context files listed in `tools/ai/config/agent.config.yaml`.

```bash
./tools/ai/scripts/context-pack.sh
```

What happens:

1. `.ai/context-pack.md` is created (git-ignored).
2. The script snapshots the contents of `apps/` and `packages/`.
3. All context files (architecture, directory map, coding standards, etc.) are concatenated with headings so any AI CLI can consume a single markdown file.

Re-run the script whenever the context files change.

## 3. Understand the Directory Layout

```
tools/ai/
  README.md             # quick overview + sample commands
  config/agent.config.yaml
  context/*.md          # architecture, coding standards, auth guide, etc.
  prompts/*.md          # coder/devops system + task prompts
  actions/*.md          # PR review checklist, CI fix playbook
  scripts/context-pack.sh
  scripts/index.sh      # placeholder for future embedding indexer
.ai/
  context-pack.md       # generated artifact (ignored by git)
```

- `config/agent.config.yaml` declares which context files feed the pack and the default model names (overridden via env vars such as `AI_CODER_MODEL`).
- `prompts/` contains the system + task prompts for the Coder and DevOps agents; point your CLI at these files to ensure consistent instructions.
- `actions/` documents shared workflows (PR review, CI fixes) that agents or humans can reference.

## 4. Running AI Agents

### GitHub Copilot CLI

```bash
cat .ai/context-pack.md | gh copilot --prompt-file - \
  --instruction-file tools/ai/prompts/coder.task.md
```

- Pipe the context pack via stdin.
- Provide the task prompt (`coder.task.md` or `devops.task.md`) using `--instruction-file`.
- Optionally set `GH_COPILOT_MODEL=${AI_CODER_MODEL}` to keep parity with the config file.

### Claude Code (Anthropic CLI)

```bash
cat .ai/context-pack.md | anthropic prompt \
  --model "${ANTHROPIC_MODEL:-claude-3-5-sonnet}" \
  --system-file tools/ai/prompts/coder.system.md \
  --input -
```

- Use `coder.system.md` (or `devops.system.md`) for the system prompt.
- Paste the feature/task prompt as part of stdin or pass `--input-file tools/ai/prompts/coder.task.md`.

### Gemini CLI (example wrapper)

```bash
cat .ai/context-pack.md | genai prompt \
  --model "${GEMINI_MODEL:-gemini-1.5-pro}" \
  --system-file tools/ai/prompts/coder.system.md \
  --input -
```

Swap `coder` for `devops` when working on CI/CD or infrastructure.

## 5. Adding the Toolkit to Your Workflow

- **Shell aliases:** Add shortcuts in your shell profile, e.g.

  ```bash
  alias ua-context='./tools/ai/scripts/context-pack.sh'
  alias ua-coder='cat .ai/context-pack.md | gh copilot --prompt-file - --instruction-file tools/ai/prompts/coder.task.md'
  ```

- **CI Enforcement:** Reference `tools/ai/actions/pr-review.md` during pull-request reviews to ensure AI-generated changes meet the repo’s acceptance criteria.

- **Updating Context:** When architecture, directories, or coding standards change, edit the relevant file under `tools/ai/context/` and regenerate the pack. This keeps all agents aligned.

## 6. FAQ

- **Where is the embedding indexer?** `tools/ai/scripts/index.sh` is intentionally a stub. Use the context pack script for now.
- **Can I add more prompts?** Yes—drop new `.md` files into `tools/ai/prompts/`. If they should be part of the standard toolkit, reference them from this guide or `tools/ai/README.md`.
- **Why is `.ai/` ignored?** The generated context pack can be large and environment-specific; keeping it local prevents unnecessary diffs.

With this setup, any developer can hand the same instructions and context to Copilot, Claude, or Gemini and get reproducible agent behavior tailored to the React Accelerator AI.

