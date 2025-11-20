CI Failure Playbook

1. Read failing job logs; identify the failing step and command.
2. For pnpm cache issues: ensure `pnpm/action-setup` and `actions/setup-node` are configured correctly.
3. For Next standalone path issues: verify `apps/web/next.config.mjs` sets `output: 'standalone'` and Dockerfile copy paths match.
4. For type errors: run `pnpm nx run-many -t typecheck` if configured, otherwise `pnpm tsc -b`.
5. Propose minimal diffs that fix the pipeline and update docs.
