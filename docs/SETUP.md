# NeuraOS alpha: setup runbook

Deploys from `NeuraDataHealth/neuraos-client-web`, branch `alpha-launch`, to the App Hosting backend `neuraos-alpha` (project `neuraos`, asia-southeast1). Every push to that branch rolls out automatically; the rollout appears as the check run `App Hosting - Rollout (neuraos/asia-southeast1/neuraos-alpha)` on the commit. The `swaindhruti` fork is not the deploy source.
Cloud commands run in **Cloud Shell** (Google Cloud console, `>_` icon), never on a laptop.

## Done
- [x] Google sign-in enabled, `localhost` authorized
- [x] Storage bucket `neuraos.firebasestorage.app` (asia-south1)
- [x] APIs enabled, admin key can call Gemini (`roles/aiplatform.user`)
- [x] Bucket CORS for `http://localhost:3000`
- [x] Budget alerts
- [x] Repo: `.env.local`, key in `.secrets/` (both gitignored), database id `neuraos` wired in

## Before any local testing (once, in this order)
Nothing reads correctly until the first three are done: a new database denies every read, the app expects `config/app`, and the account and admin queries need composite indexes.

1. **Publish the rules.** Firebase console:
   - Firestore → database **neuraos** → **Rules** → paste `firestore.rules` → **Publish**
   - Storage → **Rules** → paste `storage.rules` → **Publish**
2. **Create the config document:** `bun run seed:config` in the repo (uses `.env.local`). Or by hand: Firestore → **neuraos** → **Data** → collection `config`, document `app`:

   | Field | Type | Value |
   | --- | --- | --- |
   | `aiEnabled` | boolean | `true` |
   | `groupsEnabled` | boolean | `false` (turn on when groups are merged and tested) |
   | `contributionsEnabled` | boolean | `true` |
   | `dailySpendCapUsd` | number | `15` |

3. **Create the 4 composite indexes** (same as `firestore.indexes.json`). Firestore → database **neuraos** → **Indexes** → **Composite** → **Create index**, scope *Collection*:

   | Collection | Field 1 | Field 2 |
   | --- | --- | --- |
   | `verificationApplications` | `status` Ascending | `submittedAt` Descending |
   | `contributions` | `status` Ascending | `submittedAt` Descending |
   | `contributions` | `contributorUid` Ascending | `createdAt` Descending |
   | `chats` | `memberIds` Arrays | `lastMessageAt` Descending |

   Each takes a few minutes to build. A query that still lacks an index fails with "The query requires an index": browser queries log the create link in the browser console, server queries (admin lists) in the `bun run dev` terminal. Add any new index to `firestore.indexes.json` too.

4. **File retention (30 days).** Either deploy `firestore.indexes.json` with `firebase deploy --only firestore:indexes` (it also holds the TTL policies), or in the console: Firestore → database **neuraos** → **Time-to-live** → **Create policy** for collection group `files`, field `expiresAt`, and again for `pendingFiles`, field `expiresAt`. Then the Storage rule: `gcloud storage buckets update gs://neuraos.firebasestorage.app --lifecycle-file=storage.lifecycle.json` (deletes objects under `chats/` after 30 days; verification and contribution files are not touched).

5. **Gemini quota.** GCP console → IAM & Admin → Quotas, filter "Vertex AI" and the two models: check requests per minute and tokens per minute cover the testers (answers retry twice on 429, then show Retry).

Existing test users are sent to the Welcome step (role) on their next visit, since their user doc has no role yet. Users without an `answerStyle` get concise answers until they pick a style on the profile; no migration is needed.

## Local test
Setup per machine: README "Local setup with real Firebase". Then `bun run dev`:
- Sign in with Google once, run `bun run set-admin <your-email>`, sign out and back in.
- Run the launch criteria in `docs/SPEC.md` section 1 and the checklists in section 16 (including one question in each answer style from the profile).

## Deploy (after local testing passes)
1. **apphosting.yaml** in the repo with all env values from `.env.local` except `GOOGLE_APPLICATION_CREDENTIALS`. Push `alpha-launch` to origin.
2. **App Hosting backend (already created)**: `neuraos-alpha` in asia-southeast1, GitHub repo `NeuraDataHealth/neuraos-client-web`, live branch `alpha-launch`. Check it in Firebase console → App Hosting. Only create a new backend if it is missing, and use the same repo and branch.
3. **Cloud Shell**, give the app's service account its roles:

   ```bash
   gcloud config set project neuraos
   SA=firebase-app-hosting-compute@neuraos.iam.gserviceaccount.com
   gcloud projects add-iam-policy-binding neuraos --member=serviceAccount:$SA --role=roles/aiplatform.user
   gcloud projects add-iam-policy-binding neuraos --member=serviceAccount:$SA --role=roles/datastore.user
   gcloud projects add-iam-policy-binding neuraos --member=serviceAccount:$SA --role=roles/firebaseauth.admin
   gcloud storage buckets add-iam-policy-binding gs://neuraos.firebasestorage.app --member=serviceAccount:$SA --role=roles/storage.objectAdmin
   gcloud iam service-accounts add-iam-policy-binding $SA --member=serviceAccount:$SA --role=roles/iam.serviceAccountTokenCreator
   ```

4. **Live domain**:
   - Authentication → Settings → Authorized domains → add the App Hosting URL (`*.hosted.app`).
   - Cloud Shell, CORS with the live URL added (replace `<APP_URL>`):

     ```bash
     cat > cors.json <<'JSON'
     [{"origin":["http://localhost:3000","https://<APP_URL>"],"method":["GET","PUT"],"responseHeader":["Content-Type"],"maxAgeSeconds":3600}]
     JSON
     gcloud storage buckets update gs://neuraos.firebasestorage.app --cors-file=cors.json
     ```

5. App Hosting → **Rollouts** → start a new rollout so the roles apply. Run the launch criteria again on the live URL.

## Later (optional)
App Check enforcement, Model Armor floor setting.
