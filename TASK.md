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

The architecture review pass is done, and the owner confirmed the plan on
2026-12-22. The decisions are in `docs/decisions/0001-rebuild-v1.md`,
`docs/spec.md`, and `../DESIGN-SYSTEM.md`.

Before you write code, get a design spec from the designer role and the owner's
approval of this spec.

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
| `#hero` | Hero section: a new `h1` that names the topic, the slogan stays as a tagline |
| `#projects-grid` (inline array in `main.js`: Sipora, NetBridge, and a placeholder card; AuthCore is not there) | Astro content collection, one stable ID per project (folder-per-entity, EN now / RU-ready later — see `docs/spec.md` Content architecture), rendered at build time (no client-side fetch needed for build-time-known data) |
| `#about` | About blurb, plain markdown — not a collection |
| Footer nav | Footer links (petrachuk.com, GitHub, contact) |

The entries, their sources, and the schema are in `docs/spec.md`, sections
"Projects" and "Content architecture". The placeholder card is not migrated.

---

## Scope

### In scope

- Full visual redesign matching the shared design system.
- Astro rebuild.
- Project content collection with the entries of `docs/spec.md`, section
  "Projects", and a flagship Sipora entry linking to `sipora.petrachuk.dev`.
- SEO additions: JSON-LD, sitemap, `robots.txt`, OG image, refined OG/Twitter
  tags (`docs/spec.md`, "SEO requirements").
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
2. **Project content collection** — create the entries of
   `docs/spec.md`, section "Projects", verify all links.
3. **Layout build** — header, hero, projects grid (with flagship Sipora treatment),
   about, footer.
4. **SEO pass** — JSON-LD, sitemap, refined meta tags.
5. **QA** — Lighthouse (mobile), keyboard-only pass, link check
   (petrachuk.com ↔ petrachuk.dev ↔ sipora.petrachuk.dev cross-links all
   resolve).
6. **Build (CI) + hand off for deploy** — GitHub Actions runs install,
   typecheck, and build, producing a `dist/` artifact — same home
   Ubuntu/nginx host as `petrachuk.com` (see `../DESIGN-SYSTEM.md` §7
   "Hosting"), but this is its own repo with its own workflow and its own
   nginx docroot. CI stops at the artifact. The repository and its remote
   exist (see Open questions). The owner copies the contents of `dist/` to the
   docroot by hand (`docs/spec.md`, "Delivery").

When the build exists, do this in the same change: add it to
`../tools/check.ps1`, update the check commands in this `AGENTS.md` and in the
workspace `AGENTS.md`, and remove exception C1 (approved by the owner on
2026-12-22).

---

## Open questions for the owner

- Resolved 2026-12-19: the repository exists, with the remote
  `petrachuk/petrachuk.dev` (default branch `main`).
- Resolved 2026-12-22: delivery is manual (`docs/spec.md`, "Delivery"). The
  docroot path is not recorded; the build does not need it.
- Which of these projects are in the catalog: AuthCore, PresenceMonitor,
  bodumo-android? Sipora and NetBridge are confirmed. This blocks milestone 2.
- The status of NetBridge ("Paused" or "In Development") and of AuthCore, if it
  is included. This blocks milestone 2.
- For each other project that is included, the owner also gives the type. For
  PresenceMonitor and bodumo-android the owner also gives the status, the tags,
  the description source, and the link. This blocks milestone 2.
- Analytics: none, or Yandex Metrika with a separate counter? Until the owner
  answers, do not add analytics.
