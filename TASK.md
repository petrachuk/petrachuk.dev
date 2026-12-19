# Task

Redesign and rebuild the developer lab site at petrachuk.dev.

---

## Context

The current site is a small hand-built page (`index.html`, `style.css`,
`main.js`) that already has decent structure (header nav, hero, projects
grid populated via `main.js`, about, footer) and reasonable baseline SEO
metadata. It predates the shared design system defined for the rest of the
Petrachuk web ecosystem. This task brings it onto the same visual language
as the redesigned `petrachuk.com` and expands it into the canonical full
project catalog.

Read `../DESIGN-SYSTEM.md`, `AGENTS.md`, and `docs/spec.md` in this repo before implementation
— this document is the task breakdown, those are the design/technical
spec.

---

## Before implementation

Before writing any code, read `TASK.md` (this file), `AGENTS.md`, `docs/spec.md`, and
`../DESIGN-SYSTEM.md` end-to-end and do an architecture review pass: look for
contradictions, gaps, or ambiguities across these documents, and propose
resolutions. Do not edit files or write code during this pass. Once the open
questions below are resolved and this spec is confirmed as v1, begin
implementation, and fold any resolved decisions back into these docs.

---

## Primary goals

1. Visual alignment with `petrachuk.com`'s redesign — same tokens, same
   component grammar, distinct "workshop" personality where appropriate.
2. Become the canonical, full project catalog (personal site links here
   instead of duplicating every project).
3. Give Sipora a flagship-level presence that clearly drives traffic to
   `sipora.petrachuk.dev`.
4. Keep it trivial to add a new project entry later (content collection, no
   layout edits).

---

## Content migration map

| Current | New |
|---|---|
| `#hero` | Hero section, same tagline spirit |
| `#projects-grid` (populated by `main.js`, source unknown/inline — inspect current `main.js` before migration) | Astro content collection, one stable ID per project (folder-per-entity, EN now / RU-ready later — see `docs/spec.md` Content architecture), rendered at build time (no client-side fetch needed for build-time-known data) |
| `#about` | About blurb, plain markdown — not a collection |
| Footer nav | Footer links (petrachuk.com, GitHub, contact) |

Action: read `main.js` first to see how the current projects grid is
populated (inline array vs. fetch) before deciding the exact content
collection schema — don't assume, verify.

---

## Scope

### In scope

- Full visual redesign matching the shared design system.
- Astro rebuild.
- Project content collection: migrate AuthCore, NetBridge, add a flagship
  Sipora entry linking to `sipora.petrachuk.dev`.
- SEO additions: JSON-LD (`WebSite`, optionally per-project schema),
  sitemap.xml, refined OG/Twitter tags.
- GitHub Actions build pipeline (separate from `petrachuk.com`'s — this is
  its own repo).

### Out of scope

- Bilingual RU content — English only for v1 (see `AGENTS.md`). The i18n
  mechanism should still be Astro's built-in one so RU can be added later
  without restructuring, but no RU copy needs to be written now.
- Redesigning `SiporaWebsite` itself.
- Any backend/dynamic project-fetching (e.g. pulling from GitHub API at
  runtime) — stays static/build-time.

---

## Milestones

1. **Design system pass** — bring in the same Tailwind v4 `@theme` CSS
   tokens as `petrachuk.com` (no legacy `tailwind.config.js/ts`; keep them in
   sync per `../DESIGN-SYSTEM.md` §7's note on propagating shared-token
   changes to both repos).
2. **Project content collection** — migrate existing 2 projects, add Sipora
   as a flagship entry, verify all links.
3. **Layout build** — hero, projects grid (with flagship Sipora treatment),
   about, footer.
4. **SEO pass** — JSON-LD, sitemap, refined meta tags.
5. **QA** — Lighthouse (mobile), keyboard-only pass, link check
   (petrachuk.com ↔ petrachuk.dev ↔ sipora.petrachuk.dev cross-links all
   resolve).
6. **Build (CI) + hand off for deploy** — GitHub Actions runs install,
   typecheck, and build, producing a `dist/` artifact — same home
   Ubuntu/nginx host as `petrachuk.com` (see `../DESIGN-SYSTEM.md` §7
   "Hosting"), but this is its own repo with its own workflow and its own
   nginx docroot, and delivery of `dist/` to that docroot is a separate
   infrastructure decision, not designed here. Confirm this repo also needs
   `git init` (it currently has no `.git`) before setting up CI.

---

## Open questions for the owner (not blocking design/build start)

- Repo needs `git init` and a remote — currently untracked. Confirm before
  setting up GitHub Actions.
- Nginx docroot path for petrachuk.dev on the home server, and how `dist/`
  should be delivered there (see `../DESIGN-SYSTEM.md` §7 "Hosting" — this
  is undecided, not defaulted to a specific mechanism).
- Any additional projects beyond AuthCore/NetBridge/Sipora that should be
  cataloged here now, or is the list currently complete?
