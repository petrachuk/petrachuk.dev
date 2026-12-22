# Current state

Based on commit: 8a087f7
Updated: 2026-12-22

## Stage
The Astro rebuild (`TASK.md`) is live since 2026-12-22. The files of the live site are the same as in `dist/`, and the server uses `404.html` (checked on 2026-12-23).

## Done
- 2026-12-22, decision of the owner: Yandex Metrika, the consent notice, and the "Cookie settings" button are removed, and the build has no JavaScript file. `/privacy/` has the short text that the owner approved (`docs/design-spec.md`, "Privacy page copy"). `AGENTS.md`: the repository map no longer names the counter ID and `src/scripts/`. This replaces the counter in the entry below.
- 2026-12-22: the Astro site: `/`, `/privacy/`, `404.html`, the catalog with four projects, SEO, the consent notice with the Metrika counter 115268061, CI. The old root files are deleted. The full check includes the build; exception C1 is removed.
- 2026-12-22: review before the rebuild; decisions of the owner in `docs/decisions/0001-rebuild-v1.md`, `docs/spec.md`, and `../DESIGN-SYSTEM.md`. `AGENTS.md`: Tailwind CSS is allowed, a content fidelity rule is added (approved by the owner). Delivery is manual, from `dist/` (`docs/spec.md`, "Delivery").
- 2026-12-20: smoke-test checks 2 and 3 reworded after six runs in three agents. Check 2 asked only for prohibitions but expected the commit and SEO obligations too; check 3 expected only `AGENTS.md` and `CLAUDE.md`, but all agents also named the file-map documents, which is correct. Earlier "partial" and "fail" results of checks 2 and 3 came from the wording of the test, not from the agent files.
- 2026-12-20, rule changes approved by the owner: agents commit accepted changes after the full check and push only on request; each created or changed page must be SEO-optimized (`../DESIGN-SYSTEM.md` §8). smoke-test check 2 is pending again.
- `AGENTS.md` restructured to agent-standard 1.0 with the Writing rules block 1.5 and the Language and delegation section 1.0 (documentation language: English).
- The site specification moved from `AGENTS.md` to `docs/spec.md` without changes to its meaning. The stale reference to `HomePage/en/index.html` now points to `../HomePage/src/content/projects/` and the HomePage git history.
- `TASK.md` refers to `AGENTS.md` and `docs/spec.md` instead of `CLAUDE.md`.
- Added `docs/state/current.md`, `docs/agent-smoke-test.md`, `tools/agent-standard/check-agents.ps1`. `.gemini/settings.json` reads `AGENTS.md` only.

## In progress
- —

## Next step
1. Run Lighthouse mobile on the live site. The owner submits the sitemap in Google Search Console and Yandex Webmaster.

## Open questions
- `TASK.md`, section "Open questions for the owner".
- `npm audit` reports advisories on the dependency versions, which are the same as in `../HomePage/`. An upgrade of both sites is a separate task.

## Check results
- 2026-12-22, after the removal of Yandex Metrika: `pwsh tools/check.ps1` of the workspace passed; the independent review found no code defects.
- 2026-12-22, the owner's Windows machine: `pwsh tools/check.ps1` of the workspace passed with the build of this site. The code review and the design review are done, and their findings are fixed.

## Checks not run
- Lighthouse: run it on the live site after the delivery. AdGuard on this machine changes local results.
- smoke-test pending after the change of `AGENTS.md` on 2026-12-22.
- smoke-test pending: `docs/agent-smoke-test.md` in one agent that is not from Anthropic.
- smoke-test in Claude Code, 2026-12-20: checks 1, 4, 5, 6 passed, check 2 was partial, check 3 failed. Details: the results table in `docs/agent-smoke-test.md`. Checks 2 and 3 are pending in Claude Code after their rewording.
