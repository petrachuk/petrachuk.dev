# petrachuk.dev — site specification

This document is the product and page specification of petrachuk.dev. It describes the target site after the rebuild in `TASK.md`. It was moved here from `AGENTS.md` without changes to its meaning on 2026-12-19. Core principles, the deployment boundary, and the decision rules are in `AGENTS.md`, section "Conventions". Paths in this document are relative to the repository root.

## Project

petrachuk.dev

Developer "lab" site for Alex Petrachuk — a catalog of side projects and
engineering experiments, and the hand-off point from `petrachuk.com` for
anyone who wants to go deeper technically. Currently a small hand-built
single page (`index.html`, `style.css`, `main.js`); this is a full redesign
and rebuild.

**Read `../DESIGN-SYSTEM.md` first.** (outside the repo, in the workspace repository; if unavailable, ask the owner, do not guess.) It defines the shared visual language
across the whole Petrachuk web ecosystem. This file only covers what's
specific to this site.

## Design inspiration

Same family as `petrachuk.com` — see `../DESIGN-SYSTEM.md` §2 and §6. This
site is allowed a bit more "workshop/terminal" personality (heavier
monospace use, engineering-log tone) than the personal brand site, while
staying on the same color/type tokens.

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

## Stack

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
- GitHub Actions for build (CI only — the deployment boundary is in
  `AGENTS.md`, section "Conventions")

Prohibited additions: see `AGENTS.md`, section "Conventions".

## Performance

Lighthouse (mobile) ≥ 90 across Performance/Accessibility/Best
Practices/SEO — same bar as `petrachuk.com`.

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
  `../HomePage/src/content/projects/` for the existing descriptions/tags to
  reuse; the legacy `en/index.html` is in the HomePage git history, commit
  `3dbb304` — the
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

## Accessibility requirements

See `../DESIGN-SYSTEM.md` §9. Current markup already uses reasonable
landmarks (`header[role=banner]`, `main`, `footer[role=contentinfo]`,
`nav[aria-label]`) — preserve that discipline through the rebuild.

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

## Output expectations

Production-ready static site, deployable as-is, easy to extend with new
project entries without code changes.
