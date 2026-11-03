# AGENTS.md

## Project

petrachuk.dev

Developer "lab" site for Alex Petrachuk — a catalog of side projects and
engineering experiments, and the hand-off point from `petrachuk.com` for
anyone who wants to go deeper technically. Currently a small hand-built
single page (`index.html`, `style.css`, `main.js`); this is a full redesign
and rebuild.

**Read `../DESIGN-SYSTEM.md` first.** It defines the shared visual language
across the whole Petrachuk web ecosystem. This file only covers what's
specific to this site.

---

## Design inspiration

Same family as `petrachuk.com` — see `../DESIGN-SYSTEM.md` §2 and §6. This
site is allowed a bit more "workshop/terminal" personality (heavier
monospace use, engineering-log tone) than the personal brand site, while
staying on the same color/type tokens.

---

## Who this site is for

Developers — people who followed a GitHub link, an app store "developer
website" link, or a link from `petrachuk.com`'s "see all projects" CTA.
English-only audience for v1.

Primary jobs the site must do:

1. Give a fast, scannable index of everything Alex has built and open-sourced.
2. Give Sipora — the flagship product — a visible, distinct highlight that
   drives through to `sipora.petrachuk.dev`.
3. Link back to `petrachuk.com` for anyone who wants the resume/career view,
   and to GitHub for anyone who wants the code.

---

## Core principles

1. This is a catalog, not a résumé — lead with projects, not biography.
2. One accent color, shared token set with `petrachuk.com` (see
   `../DESIGN-SYSTEM.md` §3.1) — don't invent a separate palette.
3. Data-driven project list — adding a new project must not require touching
   layout code.
4. English-only for v1. Build on the same Astro i18n mechanism as
   `petrachuk.com` so RU can be added later without a rewrite, but do not
   spend effort translating content now unless asked.

---

## Technical constraints

### Stack

Same as `petrachuk.com` — see `../DESIGN-SYSTEM.md` §7:

- Astro, static output
- TypeScript, strict mode
- Tailwind CSS v4, configured CSS-first via `@theme` in CSS — no legacy
  `tailwind.config.js/ts`
- Astro Content Collections for the project catalog (one stable ID per
  project — see Content architecture below)
- Prettier + `prettier-plugin-astro`
- `astro-icon`
- `@astrojs/sitemap`
- GitHub Actions for build (CI only — see Deployment below)

Do NOT use Bootstrap, a CMS, a backend, or React/Vue/Svelte/any UI
framework. If a genuine interactivity need comes up that vanilla JS/Astro
can't cover, raise it with the owner as a scope change rather than defaulting
into adding one.

### Deployment

This repo's CI is only responsible for producing a static build artifact
(install, typecheck, build → `dist/`), independent from `petrachuk.com`
(separate repo, separate pipeline). How `dist/` reaches the nginx host is an
infrastructure decision outside this build — see `../DESIGN-SYSTEM.md` §7
"Hosting".

### Performance

Lighthouse (mobile) ≥ 90 across Performance/Accessibility/Best
Practices/SEO — same bar as `petrachuk.com`.

---

## Pages / routes

### `/` (Home)

Single-page layout, sections in nav order:

#### Hero

- Site identity ("petrachuk.dev" wordmark/logo), short tagline (current copy:
  "Build. Ship. Iterate." — keep or refine, same spirit).
- Primary CTA: jump to Projects.
- Secondary CTA/link: "Visit petrachuk.com" (personal site).

---

#### Projects

Full catalog, data-driven (content collection entry per project), each with:

- Name, one-paragraph description, tech tag pills, external link (GitHub or
  live URL).
- Migrate current entries: **AuthCore**, **NetBridge** (see
  `HomePage/en/index.html` for the existing descriptions/tags to reuse — the
  personal site currently duplicates this content; after this redesign,
  `petrachuk.com` shows only 2–3 curated highlights and links here for the
  rest, so this catalog becomes the canonical, fuller version).
- **Sipora gets a visually distinct, larger "flagship" treatment** — not just
  another card in the grid. Card/section image or icon should nod to
  Sipora's own product visual identity (see `../DESIGN-SYSTEM.md` §6) without
  copying its palette outright. Links to `https://sipora.petrachuk.dev/`.

---

#### About

Short blurb (current copy: "Independent software engineering projects
focused on practical tools, distributed systems and mobile development." —
keep or tighten).

---

#### Footer

- Links: `petrachuk.com`, GitHub, contact (email).
- Colophon optional.

---

## SEO requirements

- Meta title/description, Open Graph, Twitter Card tags (current
  `index.html` already has a reasonable baseline — carry forward and refine,
  don't regress). Use one static OG image; no dynamic per-page OG
  generation.
- `canonical` tag.
- JSON-LD: add a `WebSite` (and optionally `SoftwareApplication` per project,
  or at minimum for Sipora) schema — none exists currently.
- `sitemap.xml` via `@astrojs/sitemap`, `robots.txt`.
- Self-hosted, subsetted fonts (EN only needed here), `font-display: swap`.

---

## Accessibility requirements

See `../DESIGN-SYSTEM.md` §9. Current markup already uses reasonable
landmarks (`header[role=banner]`, `main`, `footer[role=contentinfo]`,
`nav[aria-label]`) — preserve that discipline through the rebuild.

---

## Content architecture

Collections are for repeating entities only — the project catalog. The Hero
tagline and About blurb are one-off page copy (plain markdown/text), not a
collection.

- **Project entries** — one collection, one stable ID per project (English
  only for now, but the same folder-per-entity shape as `petrachuk.com` uses
  for Experience/Projects, so RU can be added later without restructuring):

  ```text
  src/content/projects/
      authcore/
          en.md
      netbridge/
          en.md
      sipora/
          en.md
  ```

  Fields: name, url, description, tags, `flagship` boolean (true for
  Sipora).

No hardcoded repeated markup for project cards.

---

## Decision rules for implementation

When uncertain:

1. Check `../DESIGN-SYSTEM.md` first.
2. Prefer the simplest Astro-native solution over adding a dependency.
3. When this site's needs and `petrachuk.com`'s CLAUDE.md/TASK.md conflict on
   a shared-component detail, treat `../DESIGN-SYSTEM.md` as the tiebreaker;
   if it doesn't resolve it, match whichever choice `petrachuk.com` already
   made (it's the primary brand surface).

---

## Output expectations

Production-ready static site, deployable as-is, easy to extend with new
project entries without code changes.

## Tool-agnostic instructions (keep this section when editing rules)

- AGENTS.md is the single source of project rules for every AI coding tool.
  CLAUDE.md, GEMINI.md and other tool-specific files only import it and add
  notes for that tool.
- This file stays plain Markdown: no frontmatter, no `@`-imports, no
  `$ARGUMENTS`, no tool-specific slash commands.
- Nothing here may require MCP servers, subagents, skills or hooks. They are
  accelerators: where a tool lacks them, do the same work in the main session —
  roles described in `.claude/agents/` are performed one after another,
  `SKILL.md` files are read as ordinary documents.
- Every referenced file is given by a relative path, so a tool without
  auto-loading can open it with a normal file read.
- When rules change, change them here or in the documents linked from here —
  not in tool-specific files and not in an agent's private memory.

## Instruction files map

- AGENTS.md — # AGENTS.md
