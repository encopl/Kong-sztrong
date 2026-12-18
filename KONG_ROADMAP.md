# KONG SZTRONG — customization roadmap

This roadmap tracks the planned transformation of the openGym fork. Check items only after implementation and verification.

## Phase 0 — Baseline and safe fork
- [x] Fork upstream openGym into `encopl/Kong-sztrong`.
- [x] Create a dedicated customization branch.
- [x] Add project identity, scope, and licensing reminders to the README.
- [ ] Record the upstream baseline commit and establish a repeatable local/CI build.
- [ ] Identify app branding, PWA manifest, native app assets, and theme entry points.

## Phase 1 — Kong visual identity
- [ ] Add the approved Kong mascot/logo assets in suitable resolutions and formats.
- [ ] Update app name, title, install prompt, and PWA metadata to KONG SZTRONG.
- [ ] Apply black/white/red theme with restrained gold details, keeping contrast and accessibility.
- [ ] Replace upstream app icons/splash branding only; do not touch exercise illustrations or animations.
- [ ] Review the main screens on narrow iPhone layouts and desktop.

## Phase 2 — Workout XP and progression
- [ ] Define a transparent XP formula for completed workouts, sets, milestones, and personal records.
- [ ] Add profile-level XP and rank progression with persistence and migration safety.
- [ ] Build a Kong evolution/rank display that fits existing profile and stats screens.
- [ ] Add achievements and PR milestones without duplicating or corrupting workout history.
- [ ] Cover XP/rank calculations with tests; handle edited/deleted workouts consistently.

## Phase 3 — Social motivation
- [ ] Define opt-in friends/leaderboard model and privacy boundaries.
- [ ] Add weekly activity and progress ranking with clear anti-cheat/validation rules.
- [ ] Keep solo/offline use fully functional when social features are disabled.

## Quality gates
- [ ] Existing workout logging, plans, exercise media, history, import/export, and sync remain intact.
- [ ] Tests and build pass before each merge.
- [ ] PWA install, offline behavior, and mobile layouts are checked.
- [ ] AGPL-3.0 and upstream/third-party media notices remain preserved.

## Status
Planning document only. Roadmap items are not implemented unless checked and verified.
