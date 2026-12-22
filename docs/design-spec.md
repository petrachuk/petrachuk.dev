# petrachuk.dev — design spec

The owner approved this design and the page copy on 2026-12-22. Sizes are in px, with the Tailwind class where useful. Page structure, data, and SEO rules are in `docs/spec.md`. Shared rules are in `../DESIGN-SYSTEM.md`.

## Common
- Tokens: the `@theme` block of `../HomePage/src/styles/global.css`, unchanged. There are no new tokens.
- Container: `max-w-6xl` (1152), centred, `px-4`, `lg:px-8`. Breakpoints: 640, 768, 1024.
- Radii: buttons 4, cards 8, pills full.
- Transitions: 200ms, `ease-out-quart`. There is no entrance animation.
- Focus on every interactive element: 2px `accent` outline, offset 2. The pressed state looks like hover.
- Links open in the same tab.
- Reduced motion: no smooth scroll and no translate; colour changes stay.
- Skip link "Skip to main content" to `#main-content`: first element of `<body>`, visible only on focus; fixed, 16 from the top and the left, `bg-bg-elevated`, `text-accent`, `text-sm`, padding 8/16.
- Interactive targets in the header, the footer, and buttons are at least 44 high.
- `body` is at least as high as the viewport, so the footer stays at the bottom on short pages.
- Outline: `header` > `nav`; `main#main-content` > hero, `section#projects`, `section#about`; `footer`. Headings: `h1` hero, `h2` sections, `h3` projects.

## Header
- Not sticky, with a bottom `border`.
- Wordmark: link to `/`, `font-mono text-sm text-text-primary`, accessible name "petrachuk.dev home".
- Nav, `aria-label` "Main navigation": Projects (`/#projects`), About (`/#about`), petrachuk.com (`https://petrachuk.com/en/`). `font-mono text-sm text-text-secondary`, hover `accent`. No active state.
- From 640: one row, height 64, gap 32. Below 640: two rows (wordmark, nav) without a gap, 24 between the links. No menu button.

## Hero
- Left-aligned. Padding 64 top and bottom; from 1024: 96 top, 64 bottom.
- Tagline above the `h1`: `font-mono text-sm text-accent`.
- `h1`: 12 below, `text-2xl font-semibold`.
- Hero line: 16 below, `text-base text-text-secondary`, max 60ch.
- Buttons: 32 below, gap 12, wrap. "View projects" is primary, "Visit petrachuk.com" is ghost.

## Sections
- Padding 64 top and bottom at every width. Content starts 32 below the heading.
- `SectionHeading` as on petrachuk.com: "01" Projects, "02" About. The section has `aria-labelledby`.

## Project cards
- Status and type: `<dl>` with the labels "status" and "type", `font-mono text-xs`, columns `6ch 1fr`, gaps 4/12. Labels `text-secondary`, values `text-primary`, the same for every status.
- Tags: `TagPill` in `<ul aria-label="Technologies">`, gap 8, without font ligatures ("C++").
- Flagship card (`flagship: true`): an `<article>` above the grid, `bg-bg-elevated`, `border`, radius 8, padding 24, from 768: 32.
  - Icon 96, text 24 below it. From 768: icon 160 on the left, gap 40.
  - `h3` `text-xl font-semibold`; status and type 12 below; description 16 below (`text-base text-text-secondary`, max 60ch); tags 16 below; ghost button 24 below.
- Ordinary card: `<li>`, a column of the full row height, the same surface, padding 24.
  - `h3` `text-lg font-semibold`; status and type 12 below; description 12 below (`text-sm text-text-secondary`, max 60ch); tags at the bottom, at least 16 below; link 16 below.
  - Link: `font-mono text-sm text-accent` with an arrow icon of 14, `aria-hidden`.
- Link text comes from `url`: "{title} on GitHub" for `github.com`, otherwise "Open {hostname}". A card without `url` has no link and no hover state.
- The whole card is clickable through its only link (`before:absolute before:inset-0`).
- Hover: border `text-secondary`, translate up 2. Focus: the outline goes around the card with `has-[a:focus-visible]`, not `focus-within`.
- A card without an image shows no empty box.

## Grid
Gap 24; the flagship card stands 24 above the grid. The CSS uses `:nth-child` only, so a new project needs no layout change.

| Ordinary cards | Below 640 | 640 to 1023 | From 1024 |
|---|---|---|---|
| 2 | 1 column | 2 | 2 halves |
| 3 | 1 column | 2, then 1 full width | 3 |
| 4 | 1 column | 2 + 2 | 2 + 2 |
| 5 | 1 column | 2 + 2, then 1 full width | 3 + 2 halves |

```css
@media (min-width: 640px) and (max-width: 1023.98px) {
  .project-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .project-grid > li:last-child:nth-child(2n + 1) { grid-column: 1 / -1; }
}
@media (min-width: 1024px) {
  .project-grid { grid-template-columns: repeat(6, minmax(0, 1fr)); }
  .project-grid > li { grid-column: span 2; }
  .project-grid > li:nth-last-child(2):nth-child(3n + 1),
  .project-grid > li:nth-last-child(2):nth-child(3n + 1) ~ li,
  .project-grid > li:nth-last-child(4):nth-child(3n + 1),
  .project-grid > li:nth-last-child(4):nth-child(3n + 1) ~ li { grid-column: span 3; }
  .project-grid > li:only-child { grid-column: 1 / -1; }
}
```

## About, footer, other pages
- About: `text-base text-text-secondary`, max 60ch, paragraph gap 16. Text links: `accent`, underlined, no underline on hover.
- Footer: top `border`, padding 32, `text-sm text-text-secondary`. Nav, `aria-label` "Footer navigation": petrachuk.com, GitHub, Contact, Privacy, and the button "Cookie settings". Gap 24 between the links, wrap without a row gap. Copyright on the right from 768, below the links under 768.
- `/privacy/`: the same header and footer; `h1` `text-2xl`; `h2` `text-lg font-semibold`, 32 above, 12 below; text as in About, max 65ch; padding 64, from 1024: 96 top.
- 404: the same header and footer; `main` padding 96; "404" in `font-mono text-sm text-accent`, then the `h1`, the text 16 below, buttons 32 below: "Go to the homepage" (primary, `/`), "View projects" (ghost, `/#projects`).

## Consent notice
- Last child of `<body>`, `role="region"`, `aria-label` "Analytics cookies". Sticky at the bottom, takes its own space after the footer. Static if the viewport height is under 480.
- `bg-bg-elevated`, top `border`, padding 12 plus the safe area. No backdrop, shadow, or animation.
- Text `text-sm text-text-secondary`. Buttons "Allow" and "Decline": both ghost, equal width, at least 44 high, gap 12. Below 768 in one row under the text; from 768 on the right, each at least 120 wide, and they do not shrink.
- No close button. Scrolling is not consent.
- "Cookie settings" opens the notice again, states the current choice ("Your current choice: Allow." or "Your current choice: Decline."), and moves the focus to "Allow". After the choice, the focus returns to "Cookie settings".
- Scroll padding while the notice shows: bottom 160, from 768: 96.

## Images
- Sipora: the app icon `design/store/playstore-icon-512.png` of the app repository `petrachuk/Sipora` (commit `d8f74a9`), copied without a change. Do not redraw it (owner, 2026-12-22). Alt: "Sipora app icon: an outlined drop".
- Open Graph image, 1200x630, `public/images/og.png`: background `bg`, margins 80, left-aligned. Top "petrachuk.dev", JetBrains Mono 32, `accent`. Middle "Projects by" / "Alexei Petrachuk", Inter 600, 88/1.15, `text-primary`. A 1px `border` line at y=510, below it "Build. Ship. Iterate.", JetBrains Mono 32, `text-secondary`. Alt: "petrachuk.dev: projects by Alexei Petrachuk".
- Favicon: the shape of the current `favicon.svg`, tile `bg`, letter `accent`, path `/favicon.svg`.

## Copy

| Place | Text |
|---|---|
| `h1` | Projects by Alexei Petrachuk |
| Tagline | Build. Ship. Iterate. |
| Hero line | Mobile apps, backend libraries, and engineering experiments. |
| Sipora | Android app that estimates your blood alcohol content (BAC) and the time until 0.00 ‰ from your drinks, weight, and sex. It works offline and has no account and no ads. Estimates only: not medical or legal advice. |
| PresenceMonitor | A desk device on Arduino that detects when you are sitting and reminds you to take breaks. It combines an ultrasonic sensor with a PIR motion sensor and keeps the sitting time in EEPROM. |
| NetBridge | A lightweight framework for rapid microservice development with built-in support for CQRS and event-driven architecture. It handles message brokers, logging, and flexible handler registration. |
| AuthCore | A modular authentication and authorization service powered by JWT for APIs, single-page applications (SPAs), and other web services. It provides a foundation for managing user identity, roles, and permissions. |
| About | Independent software engineering projects focused on practical tools, distributed systems and mobile development. |
| About, line 2 | My experience and contacts are on petrachuk.com. |
| Title | Projects by Alexei Petrachuk — Mobile, Backend, Arduino |
| Description | Catalog of projects by Alexei Petrachuk: the Android app Sipora, an Arduino desk presence detector, and the .NET projects NetBridge and AuthCore. |
| 404 title | Page not found \| petrachuk.dev |
| 404 `h1`, text | Page not found / The page you're looking for doesn't exist or has moved. |
| Notice | May Yandex Metrika count visits to this site? It uses cookies. Details are in the privacy policy. |
| Copyright | © 2026 Alexei Petrachuk |

- Use a non-breaking space before ‰.
- The meta description names the projects. Update it when the catalog changes.

## Privacy page copy
The owner approved this text on 2026-12-22, except the section "Server logs", which was added later on that day and waits for his approval. Source of "Server logs": the nginx and logrotate configuration of the server (owner, 2026-12-22): `petrachuk.dev.access.log` without a custom `log_format`, `daily`, `rotate 14`. Sources for the Yandex facts, read on 2026-12-22: `https://yandex.com/support/metrica/en/general/cookie-usage`, `https://yandex.com/legal/confidential/en/`, `https://yandex.com/legal/metrica_termsofuse/` (clauses 2.1 and 5.8), `https://yandex.com/support/metrica/en/code/data-collected`.

> # Privacy policy
> Last updated: December 22, 2026
>
> I am Alexei Petrachuk, and I own and run petrachuk.dev. If you have a question about your data, write to me at alex@petrachuk.com (a `mailto:` link).
>
> ## Server logs
> The web server records each request in a log: your IP address, the date and time, the page or file that you request, the page that you came from, and the name and version of your browser and system. This does not depend on your choice about analytics. I use the logs to find errors and abuse. They are kept on my own server and are deleted after about two weeks.
>
> ## Analytics
> If you allow it, I use Yandex Metrika, a web analytics service, to see how many people visit this site and where they come from. It starts only after you click "Allow". If you click "Decline" or make no choice, it does not load.
>
> Metrika collects the addresses of the pages that you open, the page that you came from, your IP address, your approximate location, your browser and its language, your device, and your screen size. Yandex may also estimate your age, gender, and interests. Session recording is off.
>
> ## Cookies
> Metrika stores cookies and similar data in your browser. The cookies that recognize a returning visitor last 1 year. Some technical cookies last up to 2 years, and in some countries a Yandex cookie can last longer. Yandex publishes the [full list of Metrika cookies](https://yandex.com/support/metrica/en/general/cookie-usage).
>
> ## Who processes the data
> The data goes to YANDEX LLC (Russia), which processes it under the [Yandex privacy policy](https://yandex.com/legal/confidential/en/).
>
> ## Your choice
> Your choice, "Allow" or "Decline", is stored in your browser and is not sent to me. To change it, click "Cookie settings" at the bottom of any page. "Decline" also deletes the Metrika cookies that this site can access. My site sipora.petrachuk.dev can share these cookies, so they are deleted there too.
>
> To block Metrika on all websites, you can install the [Yandex Metrica opt-out add-on](https://yandex.com/support/metrica/en/general/opt-out).

Title: "Privacy Policy: Analytics and Cookies | petrachuk.dev". Description: "How petrachuk.dev uses Yandex Metrika: what data it collects, how long the cookies last, who processes the data, and how to change your choice."
