# anti-slop (vendored)

- Source repository: https://github.com/dmmulroy/anti-slop
- Source commit: 13909c9e07590f5a85d93c62712259fe14a883f7 (from the install-anti-slop skill's `SOURCE_COMMIT`; copied from the skill's bundled `assets/anti-slop` snapshot)
- Installed: 2026-12-12 with `node <install-anti-slop skill>/scripts/install.mjs`
- Installed paths: `tools/oxlint/anti-slop/` (generic plugin `index.ts`, `rules/`, `shared/`, `vendor/eslint-stylistic/` with its own `LICENSE` and `UPSTREAM.md`; the opt-in `effect/` plugin is copied but not registered, because the project has no direct `effect` dependency)
- Configuration: `.oxlintrc.json` registers `./tools/oxlint/anti-slop/index.ts` and enables all generic rules plus `oxc/no-accumulating-spread` at `error`
- Dependencies: `oxlint@1.97.0` and `@oxlint/plugins@1.97.0` (exact, dev)
- Runs with: `npm run lint` (ESLint first, then Oxlint)
- Intentional deviations from upstream: none
