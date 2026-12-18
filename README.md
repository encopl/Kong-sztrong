# KONG SZTRONG

**Personalized fitness tracker and workout RPG built on openGym.**

KONG SZTRONG is a customization project based on [DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym). The goal is to preserve the upstream app's training features, exercise library, and exercise demonstrations while building a distinctive Kong-themed identity and adding workout gamification.

> **Project status:** This repository currently contains the upstream openGym codebase. The Kong SZTRONG rebrand and custom features are being introduced incrementally; this README does not claim that those UI changes or game mechanics are already implemented.

## Customization goals

- **Kong SZTRONG identity:** crowned gorilla mascot, bold black/white/red visual direction with gold accents.
- **Preserve core workout functionality:** plans, exercise catalog, training logs, progression, statistics, and data management.
- **Keep original exercise media:** existing exercise illustrations and animations should remain intact.
- **Workout RPG:** XP for training, milestones, a Kong rank/evolution ladder, achievements, personal-record rewards, and streaks.
- **Social motivation:** optional friends leaderboard and shared progress challenges.
- **Mobile-first experience:** retain responsive web/PWA behavior and prioritize iPhone usability.

## Upstream project

- Original project: [openGym](https://github.com/DuarteSantos8/openGym)
- Upstream documentation and setup instructions remain relevant while the customization is in progress.
- Upstream license: **GNU Affero General Public License v3.0 (AGPL-3.0)**. See [LICENSE](LICENSE).
- Preserve upstream copyright and license notices. Exercise media and third-party assets may have separate terms; check their notices before redistribution or commercial use.

## Development approach

1. Map the existing application structure and branding entry points.
2. Introduce Kong branding in isolated, reviewable changes without replacing exercise assets.
3. Add gamification as a layer over existing workout history and PR data.
4. Validate builds, tests, and mobile/PWA behavior after each feature.

The project is under active customization. Features are documented here as goals until they are implemented and tested.
