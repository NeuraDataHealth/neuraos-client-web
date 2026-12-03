# Repo Context (Medeula Web / Landing + Alpha App)

- **Product:** Medeula (formerly NeuraOS) — marketing landing page (`app/(marketing)/`) and alpha clinical AI chat/admin app (`app/(app)/`, `app/admin/`, `app/api/`).
- **Theme & Fonts:** Pluto warm-paper + forest-green palette (`#fcfcf8` paper, `#223b35` ink, `#245c49` green accent) in `app/globals.css`, paired with Geist & Geist Mono (`styles/fonts.ts`, `styles/typography.ts`).
- **Landing Routing:** Nav **Try it**, hero **Try it on web**, and closing CTA route to production Medeula (Pluto) at `https://icy-bay-09003b400.8.azurestaticapps.net/` (`lib/content.ts`).

## Branches & Hosting
- `alpha-launch`: Live branch auto-deployed via Firebase App Hosting (`neuraos-alpha--neuraos.asia-southeast1.hosted.app`, project `neuraos`, `apphosting.yaml`).
- `main`: Standalone Medeula marketing landing page only (no hosting backend attached).

## Progress Snapshot
- **Done:** Marketing + alpha app built; rebranded landing page to Medeula and wired web CTAs to Pluto (PR #5 `main`, PR #6 `alpha-launch`); synced Pluto's warm-paper & forest-green color theme across light, dark, and 3D scene tokens.
- **Next:** Rebrand remaining internal alpha chat/admin UI strings if/when alpha app is promoted; run real GCP/Firebase & `SPEC.md` checks (`docs/HANDOFF.md`).
