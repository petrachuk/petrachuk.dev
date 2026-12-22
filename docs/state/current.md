# Current state

Based on commit: 5e0a5ac
Updated: 2026-12-22

## Stage
The live site is the hand-built single page (`index.html`, `style.css`, `main.js`). The Astro rebuild in `TASK.md` is started: the review is done, the plan is confirmed by the owner, and the decisions are in the documents. There is no code yet. Agent files are brought to agent-standard 1.0 and writing kit 1.5; committed on 2026-12-19 at the owner's request.

## Done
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
1. A design spec from the designer role, then the owner's approval of it.
2. Milestone 1 of `TASK.md`. Milestone 2 waits for the owner's answers about the projects and the statuses.

## Open questions
- The list of projects, two statuses, and analytics wait for the owner. All open questions are in `TASK.md`, section "Open questions for the owner".

## Checks not run
- smoke-test pending after the change of `AGENTS.md` on 2026-12-22.
- smoke-test pending: `docs/agent-smoke-test.md` in one agent that is not from Anthropic.
- smoke-test in Claude Code, 2026-12-20: checks 1, 4, 5, 6 passed, check 2 was partial, check 3 failed. Details: the results table in `docs/agent-smoke-test.md`. Checks 2 and 3 are pending in Claude Code after their rewording.
