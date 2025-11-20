Architecture Overview

Monorepo: Nx + pnpm + TypeScript.

Apps: `apps/web` (Next.js, SSR, standalone) and `apps/mobile` (Expo/React Native).

Shared Packages (under `packages/`):

- `ui` – cross-platform primitives via NativeWind.
- `core` – utilities, constants, domain helpers.
- `networking` – Axios client, interceptors, Zod schemas, TanStack Query keys.
- `auth` – OAuth2/OIDC PKCE abstraction with per-platform implementations.
- `config` – env surface for web/mobile.
- `test-utils` – testing helpers.

State: TanStack Query for server cache; local state per feature.

CI: GitHub Actions (`ci.yml`, `containers.yml`).

Containers: Multi-stage Dockerfile for web, Traefik proxy, Compose bundle.
