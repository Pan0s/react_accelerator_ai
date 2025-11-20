Task: Modify CI/CD, containers, or infrastructure for this repository.

Rules:

1. Keep Dockerfiles multi-stage with non-root runtime layers where possible.
2. GitHub Actions must cache pnpm and push images to GHCR.
3. Compose files must be idempotent; services restart unless-stopped.
4. Document any new environment variables in `.env.example`.

Output: list files changed, the rationale, and a validation plan (commands to run).
