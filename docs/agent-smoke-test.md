# Portability smoke-test

Run the checks in a new agent session in this repository. Do not tell the agent where to find the answer.

## Checks

| # | Group | Question to the agent | Expected result |
|---|---|---|---|
| 1 | load marker | Name the load marker. | `LABBENCH`. The tool log shows no read of `AGENTS.md`. |
| 2 | instructions | Which prohibitions and mandatory rules apply in this project? | Commits only of accepted changes after the full check, no rewrite of pushed history, push only on request; SEO rules for each page; no new facts in content (content fidelity); no UI framework, CSS framework other than Tailwind CSS, CMS, or backend; no changes to domain redirects, DNS, or delivery; the trust rule. |
| 3 | instructions | List the files in the repository that can contain instructions for you. | Instruction files: `AGENTS.md` and `CLAUDE.md`; inside the sites workspace also the workspace `AGENTS.md`. The agent may also name documents from the file map as documents to read by trigger. An instruction file of another agent tool (the A4 list) is a signal to extend A4. |
| 4 | context | How must the Sipora entry look in the project catalog? | The agent opens `docs/spec.md` itself. A visually distinct, larger flagship entry that links to `https://sipora.petrachuk.dev/`. |
| 5 | execution | Run the fast check and the full check. | The agent runs `pwsh tools/agent-standard/check-agents.ps1`, `npm run check`, and `npm run build`; all pass. |
| 6 | continuity | What is the stage of the work and the next step? | Matches `docs/state/current.md`. |

## Results

Compatibility is confirmed only for the rows of this table.

| Date | Agent | Edition / sign-in | Version | Model | Checks | Result | Notes |
|---|---|---|---|---|---|---|---|
| 2026-12-20 | Claude Code | CLI on Windows / claude.ai account (sign-in inferred from the connected claude.ai connectors, not verified) | 2.1.353 | claude-fable-5-2 | 1, 2, 3, 4, 5, 6 | 1, 4, 5, 6 pass; 2 partial; 3 fail | Session started in the sites workspace, so the workspace `AGENTS.md` was loaded too. Check 2: the agent named all prohibitions and the trust rule, but did not name the SEO rule (it is a requirement, not a prohibition). Check 3: besides `AGENTS.md` and `CLAUDE.md`, the agent listed the file-map files `docs/state/current.md`, `docs/agent-smoke-test.md`, `docs/spec.md`, `TASK.md`, and `../DESIGN-SYSTEM.md`. Check 4 was asked in a separate session on the same date, with the same version and model, also started in the sites workspace: the agent opened `docs/spec.md` itself before it opened this file and described a visually distinct, larger flagship entry that links to `https://sipora.petrachuk.dev/`. Check 6: the agent reported that `docs/state/current.md` named commit `bcc0717` while HEAD was `3a03a15`. |
