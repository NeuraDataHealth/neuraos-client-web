# NeuraOS: handoff

For the assistant helping on this repo. Read `AGENTS.md`, `PROGRESS.md` and `docs/SETUP.md` first.

## Current state (27 Dec 2026)
- NeuraOS serves the landing page and `/privacy`, `/terms`. The app was retired and is archived on `archive/neuraos-alpha-app`.
- Deploy source: `NeuraDataHealth/neuraos-client-web`, branch `alpha-launch` (App Hosting `neuraos-alpha`). `main` mirrors `alpha-launch`.
- Firebase project `neuraos` still holds the alpha data. Nothing is deleted without a typed confirmation of the exact resource.

## How to help
- Don't run `bun run dev`, `bun run build` or `bun run start`. The person runs the app and checks the UI.
- Run `bun run lint` and `bunx tsc --noEmit` after changes.
- Never ask for, print or paste keys or `.secrets/` contents. Never commit them.
- Don't commit or push unless the person asks. Never force-push.
- Fictional test data only.
