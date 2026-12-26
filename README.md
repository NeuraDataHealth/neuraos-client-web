# NeuraOS

NeuraOS now serves the landing page and the legal pages only:

- `/`: landing page
- `/privacy` and `/terms`: legal pages (live on medeula.com)

The NeuraOS app (chat, admin, API and Firebase code) is retired. Its last full version is on branch `archive/neuraos-alpha-app` (commit `075261d`).

Stack: Next.js 16, React 19, Tailwind v4, Bun.

## Develop

```bash
bun install
bun run dev         # http://localhost:3000
bun run lint
bun run typecheck   # next typegen + tsc
```

## Deploy

Firebase App Hosting backend `neuraos-alpha` (project `neuraos`, asia-southeast1) builds `NeuraDataHealth/neuraos-client-web`, branch `alpha-launch`. Every push to `alpha-launch` rolls out automatically. `main` mirrors `alpha-launch`. Rollout and rollback: [docs/SETUP.md](docs/SETUP.md).

## Docs

- [AGENTS.md](AGENTS.md): rules for people and coding agents
- [docs/SETUP.md](docs/SETUP.md): deploy, rollback, retired alpha data
- [docs/HANDOFF.md](docs/HANDOFF.md): current state for a new helper
- [PROGRESS.md](PROGRESS.md): done, next, decisions, open questions
- `docs/SPEC.md` and `docs/TASKS.md`: describe the retired app; kept for history
