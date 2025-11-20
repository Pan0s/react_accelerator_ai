Security Guardrails

- Never commit secrets (`.env`, tokens); use `.env.example` and CI secrets.
- Validate all external data with Zod before use.
- Mobile tokens → SecureStore; web tokens → httpOnly cookies (if SSR) or oidc-client storage.
- Consider cert pinning on mobile if the threat model requires.
- No PII in logs; prefer structured logs.
