PR Review Checklist (Agent/Reviewer)

- Directory structure respected; no web-only imports in shared code.
- New endpoints have Zod schemas and typed returns.
- Auth flows unchanged or improved; tokens handled correctly.
- `pnpm nx build web` succeeds; add CI check badge if relevant.
- Tests added or updated; minimal snapshots.
- Docs updated (README or context files) when architecture changes.
