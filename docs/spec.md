# petrachuk.dev — site specification

This document is the product and page specification of petrachuk.dev. It describes the target site after the rebuild in `TASK.md`. It was moved here from `AGENTS.md` without changes to its meaning on 2026-12-19. Core principles, the deployment boundary, and the decision rules are in `AGENTS.md`, section "Conventions". Paths in this document are relative to the repository root.

## Project

petrachuk.dev

Developer "lab" site for Alexei Petrachuk — a catalog of side projects and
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

1. Give a fast, scannable index of everything Alexei has built and open-sourced.
2. Give Sipora — the flagship product — a visible, distinct highlight that
   drives through to `sipora.petrachuk.dev`.
3. Link back to `petrachuk.com` for anyone who wants the resume/career view,
   and to GitHub for anyone who wants the code.

## Stack

Same as `petrachuk.com` — see `../DESIGN-SYSTEM.md` §7:

- Astro, static output
- Astro built-in i18n: `locales: ['en']`, `defaultLocale: 'en'`,
  `prefixDefaultLocale: false`. English is at `/`. A later Russian version is
  added at `/ru/`. No `hreflang` while there is one locale.
- TypeScript, strict mode
- Tailwind CSS v4, configured CSS-first via `@theme` in CSS — no legacy
  `tailwind.config.js/ts`
- Astro Content Collections for the project catalog (one stable ID per
  project — see Content architecture below)
- Prettier + `prettier-plugin-astro`
- `astro-icon`
- `@astrojs/sitemap`
- Own `.nvmrc` in the repository root, with the same Node.js version as
  `../HomePage/.nvmrc`: CI cannot read a file of another repository
- GitHub Actions for build (CI only — the deployment boundary is in
  `AGENTS.md`, section "Conventions")

Prohibited additions: see `AGENTS.md`, section "Conventions".

## Performance

Lighthouse (mobile) ≥ 90 across Performance/Accessibility/Best
Practices/SEO — same bar as `petrachuk.com`.

## Pages / routes

### `/` (Home)

The catalog is one page: a top header, then full-width sections. No sidebar and no
scroll-spy. Keep the anchors `#projects` and `#about`. Sections in order:

#### Header

- Wordmark "petrachuk.dev", nav: Projects, About, petrachuk.com.
- The nav must be reachable on mobile.

---

#### Hero

- One `h1` that names the topic of the page (projects by Alexei Petrachuk).
  The slogan "Build. Ship. Iterate." stays next to it as a tagline, not as the
  `h1`.
- Primary CTA: jump to Projects.
- Secondary CTA/link: "Visit petrachuk.com" (personal site). All links to
  the personal site go to `https://petrachuk.com/en/`, not to the language stub.

---

#### Projects

Full catalog, data-driven (content collection entry per project), each with:

- Name, status, type, one-paragraph description, tech tag pills, external link
  (GitHub or live URL) if the project has one.
- Status and type are plain text. Statuses have no colours of their own.
- No placeholder card ("More projects coming" is removed).

Entries and sources:

| Project | Status | Type | Tags | Description source | Link |
|---|---|---|---|---|---|
| Sipora | Released | Mobile App | Android, Kotlin, Jetpack Compose, Room (given by the owner, 2026-12-22) | The English pages of `../SiporaWebsite/` | `https://sipora.petrachuk.dev/` |
| PresenceMonitor | In Development | Arduino Device | C++, Arduino | `README.md` of the repository on GitHub | `https://github.com/petrachuk/PresenceMonitor` |
| NetBridge | Paused | Backend Library | As in `../HomePage/src/content/projects/netbridge/en.md` | The same file | `https://github.com/petrachuk/NetBridge` |
| AuthCore | Paused | Backend Service | As in `../HomePage/src/content/projects/authcore/en.md` | The same file | `https://github.com/petrachuk/AuthCore` |

The table gives the order of the entries. The owner chose the projects on
2026-12-22; bodumo-android is not in the catalog. The owner
confirmed the statuses and the types on the same day.

- The text about Sipora follows the English content rules of
  `../SiporaWebsite/docs/spec.md`: no medical, safety, legal compliance, or
  precision claims. Do not reuse the old card text "responsible drinking
  companion".
- `petrachuk.com` shows only 2–3 curated highlights and links here for the
  rest. This catalog is the canonical, fuller version.
- **Sipora gets a visually distinct, larger "flagship" treatment** — not just
  another card in the grid. Card/section image or icon should nod to
  Sipora's own product visual identity (see `../DESIGN-SYSTEM.md` §6) without
  copying its palette outright: Sipora colours appear only inside its icon or
  screenshot, not in the tokens of this site. Links to `https://sipora.petrachuk.dev/`.

---

#### About

Short blurb (current copy: "Independent software engineering projects
focused on practical tools, distributed systems and mobile development." —
keep or tighten).

---

#### Footer

- Links: `petrachuk.com`, GitHub, contact (email).
- Copyright line with the name "Alexei Petrachuk".
- Colophon optional.

### `/privacy/`

The privacy policy for the analytics counter. The copy is in
`docs/design-spec.md`, "Privacy page copy". The footer and the consent notice
link to it.

### 404

`404.html`. The copy is in `docs/design-spec.md`.

## SEO requirements

- Names: the author is "Alexei Petrachuk", and the site name (`og:site_name`,
  `WebSite`) is "petrachuk.dev". "Alex Petrachuk" and "Petrachuk Labs" are not
  used.
- Meta title/description, Open Graph, Twitter Card tags (current
  `index.html` already has a reasonable baseline — carry forward and refine,
  don't regress). Use one static OG image, 1200×630; no dynamic per-page OG
  generation. The image does not exist yet.
- `canonical`: `https://petrachuk.dev/` and `https://petrachuk.dev/privacy/`.
- JSON-LD: `WebSite` with the author (`Person`, `url`
  `https://petrachuk.com/en/`), and `SoftwareApplication` for Sipora on the home
  page. `BreadcrumbList` on `/privacy/`.
- Sitemap via `@astrojs/sitemap` (`sitemap-index.xml` and `sitemap-0.xml`),
  referenced from `robots.txt`. `lastmod` is a constant that is changed by hand
  with the content, not the build time.
- `404.html` with `noindex`, not in the sitemap. Whether nginx serves it is an
  infrastructure decision of the owner.
- Self-hosted fonts, Latin subset only, `font-display: swap`.
- Analytics: Yandex Metrika with a separate counter (owner, 2026-12-22). It
  starts after the `load` event, with Session Replay, the click map, and the
  link map off.
  - The counter starts only after the visitor gives consent (owner, 2026-12-22),
    with a notice as on sipora.petrachuk.dev
    (`../SiporaWebsite/docs/analytics-plan.md`, "Consent notice"; design:
    `docs/design-spec.md`).
  - Metrika can set cookies on `.petrachuk.dev`. Both sites then share them, and
    "Decline" on one site also deletes the cookies of the other.
  - The counter ID is one constant. While it is not set, the site shows no
    notice and no "Cookie settings" button. Do not deliver the site before the
    ID is set: the text of `/privacy/` describes the notice.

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

  Frontmatter: `locale`, `title`, `status`, `type`, `tags`, `url` (optional),
  `flagship` (boolean, true for Sipora), `order` (number, position in the
  grid). The description is the body of the file. The Zod schema of the
  collection checks the fields.

The tree shows the shape. The list of entries is in "Projects" above.

No hardcoded repeated markup for project cards.

## Delivery

After the rebuild, deliver the contents of `dist/`, not the repository root.

- The owner copies the files to the docroot on the server by hand. The server
  takes nothing from the repository, so a push does not change the live site
  (owner, 2026-12-22).
- `dist/` is the output of `npm run build`. Source files, `docs/`, and
  `node_modules/` do not belong in the docroot.
- Until the rebuild is finished, the site consists of `index.html`, `style.css`,
  `main.js`, and `favicon.svg` in the repository root. After the first delivery
  of `dist/`, `style.css` and `main.js` in the docroot are not used any more.

## Output expectations

Production-ready static site, deployable as-is, easy to extend with new
project entries without code changes.
