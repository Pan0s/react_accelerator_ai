Task: Implement or refactor features within this repository.

Rules:

1. Respect the directory map and coding standards from the context pack.
2. All network calls must go through `packages/networking/apiClient.ts` plus Zod schemas.
3. Add or extend `queryKeys.ts` when creating new data flows.
4. Ensure `pnpm nx build web` compiles and `pnpm test` passes.

Output: list the changed files with code blocks per file and include a short test plan.
