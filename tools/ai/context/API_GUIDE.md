API Guide

- Use `packages/networking/apiClient.ts` for HTTP calls (Axios).
- Define schemas in `packages/networking/src/schemas/*.ts` or inline per endpoint.
- Add keys in `queryKeys.ts`; prefer `useQuery`/`useMutation` wrappers.
- Auth: `Authorization: Bearer <token>` is applied by the interceptor.
- On 401, rely on `refreshTokenIfNeeded()`; never inline token logic in features.
