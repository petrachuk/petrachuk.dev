# Current state

Based on commit: e7e8848
Updated: 2026-12-20

## Stage
The live site is the hand-built single page (`index.html`, `style.css`, `main.js`). The redesign and Astro rebuild in `TASK.md` are planned and not started. Agent files are brought to agent-standard 1.0 and writing kit 1.5; committed on 2026-12-19 at the owner's request.

## Done
- 2026-12-20: smoke-test checks 2 and 3 reworded after six runs in three agents. Check 2 asked only for prohibitions but expected the commit and SEO obligations too; check 3 expected only `AGENTS.md` and `CLAUDE.md`, but all agents also named the file-map documents, which is correct. Earlier "partial" and "fail" results of checks 2 and 3 came from the wording of the test, not from the agent files.
- 2026-12-20, rule changes approved by the owner: agents commit accepted changes after the full check and push only on request; each created or changed page must be SEO-optimized (`../DESIGN-SYSTEM.md` §8). smoke-test check 2 is pending again.
- `AGENTS.md` restructured to agent-standard 1.0 with the Writing rules block 1.5 and the Language and delegation section 1.0 (documentation language: English).
- The site specification moved from `AGENTS.md` to `docs/spec.md` without changes to its meaning. The stale reference to `HomePage/en/index.html` now points to `../HomePage/src/content/projects/` and the HomePage git history.
- `TASK.md` refers to `AGENTS.md` and `docs/spec.md` instead of `CLAUDE.md`.
- Added `docs/state/current.md`, `docs/agent-smoke-test.md`, `tools/agent-standard/check-agents.ps1`. `.gemini/settings.json` reads `AGENTS.md` only.

## In progress
- —

## Next step
1. The architecture review pass before implementation, as `TASK.md` describes.

## Open questions
- Other open questions are in `TASK.md`, section "Open questions for the owner".

## Checks not run
- smoke-test pending: `docs/agent-smoke-test.md` in one agent that is not from Anthropic.
- smoke-test in Claude Code, 2026-12-20: checks 1, 4, 5, 6 passed, check 2 was partial, check 3 failed. Details: the results table in `docs/agent-smoke-test.md`. Checks 2 and 3 are pending in Claude Code after their rewording.
