Auth Guide (OAuth2/OIDC PKCE)

- Use the `packages/auth` facade: `signIn`, `signOut`, `getAccessToken`, `refreshTokenIfNeeded`, `getUser`.
- Web: `oidc-client-ts` with `localStorage` store; silent renew allowed.
- Mobile: `expo-auth-session`; exchange code on backend; store tokens in `SecureStore`.
- Never expose client secrets in mobile.
