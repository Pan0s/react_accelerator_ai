# React Accelerator AI

A production-ready Nx monorepo that ships a shared React codebase to the web (Next.js 15) and mobile (Expo / React Native) with NativeWind styling, OAuth2/OIDC (PKCE) plumbing, shared networking, and batteries-included DevOps (Docker, Traefik, CI, DevContainer).

## Directory map

```
apps/
  web/        Next.js app (standalone output, OAuth-aware)
  mobile/     Expo app with NativeWind + auth bridge
packages/
  ui/         Cross-platform primitives (NativeWind + react-native-web)
  core/       Misc helpers
  networking/ Axios + TanStack Query + Zod client
  auth/       Platform-specific OAuth2 PKCE clients and shared shim
  config/     Typed env accessors
  test-utils/ Shared testing helpers
tools/
  compose/    Traefik reverse proxy + docker-compose stack
  ai/         Placeholder prompts + CLI stub for repo-aware agents
  ci/         Dockerfile.eas used for reproducible Expo EAS builds
```

## Prereqs

- Node 20+
- pnpm 9 (`npm i -g pnpm`)
- Expo CLI (`pnpm dlx expo --version` to confirm)
- Docker Desktop (for the container + Traefik workflow)

## Setup

```sh
cp .env.example .env   # customize issuer/client IDs before running auth flows
pnpm install
```

## Local development

| Task             | Command                    | Notes                                                              |
| ---------------- | -------------------------- | ------------------------------------------------------------------ |
| Web dev server   | `pnpm nx serve web`        | http://localhost:3000, uses TanStack Query + shared UI             |
| Expo / Mobile    | `pnpm nx run mobile:start` | Launches Expo Dev Tools; NativeWind classes work on device and web |
| Lint             | `pnpm lint`                | Runs Nx lint target across projects                                |
| Test             | `pnpm test`                | Placeholder (extend per package/app)                               |
| Build everything | `pnpm build`               | Invokes Nx run-many build target                                   |

The shared `@acme/auth` module exposes `setAuthClient`, `signIn`, `signOut`, `getAccessToken`, and `refreshTokenIfNeeded`. Web wires in the `oidc-client-ts` browser client, while mobile relies on `expo-auth-session` plus SecureStore. `@acme/networking` composes Axios + TanStack Query with those auth hooks for consistent API access.

## NativeWind / Tailwind

`tailwind.config.js` scans both apps plus shared packages so class names resolve across React Native and React Native Web. The `packages/ui/Button` primitive demonstrates how to share pressable components everywhere.

## Containerization and Traefik

1. Build the standalone Next.js image: `docker build -f apps/web/Dockerfile .`
2. Bring up Traefik + web behind HTTPS from `tools/compose`:

   ```sh
   cd tools/compose
   docker compose up -d --build
   ```

   Traefik is configured with ACME (Let's Encrypt) and routes `https://your-domain.com` to the web container on port 3000. Update `tools/compose/traefik/dynamic.yml` with your hostnames and make sure `.env` is mounted with production values.

## Expo / EAS builds

`tools/ci/Dockerfile.eas` provides a pinned Node 20 image with the Expo and EAS CLIs plus `jq`. Reuse it inside CI or GitHub Actions to trigger reproducible `eas build` jobs (see section 15 of the spec for sample steps).

## Dev Container

`.devcontainer/` describes a VS Code Dev Container that installs pnpm (via Corepack) and project dependencies on start. Open the repo in a container for a ready-to-run environment with the ESLint and Prettier extensions preinstalled.

## CI/CD

- `.github/workflows/ci.yml` runs pnpm install + `pnpm affected` on pushes and pull requests.
- `.github/workflows/containers.yml` builds and pushes the web image to GHCR (`ghcr.io/<owner>/react-accelerator-ai-web`).
- Husky + lint-staged enforce Prettier formatting and commitlint (`.husky/commit-msg`).

## Acceptance checklist

- `pnpm install` from a clean clone
- `pnpm nx serve web` renders the home page with shared UI + JSON preview
- `pnpm nx run mobile:start` boots the Expo experience
- `pnpm nx build web` emits `dist/apps/web/.next/standalone`
- `docker build -f apps/web/Dockerfile .` succeeds
- `docker compose up -d --build` from `tools/compose` brings up Traefik + web
- GitHub Actions workflows pass on push/PR

Happy shipping!


