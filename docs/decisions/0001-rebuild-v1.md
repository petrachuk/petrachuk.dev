# 0001. Decisions for the Astro rebuild, v1

Status: accepted (2026-12-22)
Date: 2026-12-22

## Context
The review before the rebuild (`TASK.md`) found contradictions between `../DESIGN-SYSTEM.md`, `AGENTS.md`, `docs/spec.md`, and the live site. The owner decided on 2026-12-22.

## Decision
| Subject | Decision | Why |
|---|---|---|
| URL | English at `/`, a later Russian version at `/ru/`, no language stub | The existing URL, its canonical, and the links from the sibling sites do not change |
| Layout | Top header, hero, full-width project grid; no sidebar | Two sections do not need a sidebar with scroll-spy; the catalog needs the width |
| Status and type of a project | Kept, shown as plain text without status colours | One accent colour (`../DESIGN-SYSTEM.md` §2) |
| Names | Author "Alexei Petrachuk", site "petrachuk.dev" | The same author name as on the two other sites |
| CSS framework | Only Tailwind CSS | The old rule prohibited every CSS framework, but the stack includes Tailwind CSS |
| Placeholder card | Removed | The owner's decision |

The full description is in `docs/spec.md` and `../DESIGN-SYSTEM.md` §4, §6, §7.

## Consequences
- petrachuk.com and petrachuk.dev have different URL schemes and layouts. The tokens and the other shared components stay the same.
- The open points are in `TASK.md`, "Open questions for the owner".

## Update 2026-12-22: analytics
The earlier decision to use a Yandex Metrika counter that starts only after consent (recorded in `docs/spec.md`, "SEO requirements", not in the table above) is superseded on 2026-12-22 by the owner's decision: no analytics counter and no consent notice. See `../DESIGN-SYSTEM.md` §8.1.
