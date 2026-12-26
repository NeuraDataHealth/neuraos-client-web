# NeuraOS: deploy and rollback runbook

## What is live
- App Hosting backend `neuraos-alpha`, project `neuraos`, region asia-southeast1.
- Source: GitHub `NeuraDataHealth/neuraos-client-web`, live branch `alpha-launch`.
- Serves `/`, `/privacy` and `/terms`. `apphosting.yaml` sets `runConfig` only: no env vars and no secrets.
- `.firebaserc` sets the project alias `neuraos`. `firebase.json` is `{}`.
- Each push to `alpha-launch` starts a rollout. It shows as the check run `App Hosting - Rollout (neuraos/asia-southeast1/neuraos-alpha)` on the commit.

## Ship a change
1. Branch from `origin/alpha-launch` and open a PR into `alpha-launch`.
2. Run `bun run lint` and `bunx tsc --noEmit`. Fix everything they report.
3. Merge the PR. Wait until the rollout check on the merge commit shows `success`.
4. Check `/`, `/privacy` and `/terms` on the live URL.
5. Mirror to `main`: make `main` have the same tree as `alpha-launch` (see PROGRESS.md, Decisions).

## Roll back
App Hosting console → `neuraos-alpha` → Rollouts → choose the previous successful rollout → Roll back. Then revert the bad commit on `alpha-launch` so the next push doesn't redeploy it.

## Retired app
Full app code: branch `archive/neuraos-alpha-app` (commit `075261d`). Read it for reference. Don't deploy it to `neuraos-alpha` without a plan.

## Alpha data (not deleted yet)
These stay in project `neuraos` until the deletion step runs:
- Firebase Auth users
- Firestore database `neuraos` (asia-south1, not `(default)`)
- Cloud Storage bucket `neuraos.firebasestorage.app`

Keep the project `neuraos`: App Hosting runs there. Each deletion needs a typed confirmation of the exact resource.
