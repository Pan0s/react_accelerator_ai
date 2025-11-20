Coding Standards

- TypeScript strict mode; explicit types at module boundaries.
- File naming: camelCase for files, PascalCase for components.
- React: functional components and hooks; avoid default exports in libs.
- Error handling: typed results or throw; do not swallow errors in interceptors.
- All new endpoints must include a Zod schema and be parsed before use.
- UI: use `packages/ui` primitives; never import web-only libs into shared code.
- Commits: Conventional Commits; PRs must include tests for new logic.
