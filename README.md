# Ledger — a portfolio template for product engineers

A quiet, editorial portfolio for engineers who build products and want the work to read like writing, not a dashboard. Plain HTML, CSS and JavaScript: no framework, no build step, no dependencies.

**Live demo:** https://ledger-zlk.pages.dev

## What it is

Ledger is for the engineer whose job is judgement: platform work, infrastructure, developer tools, product engineering. The page is set like a printed report, with numbered sections, hairline rules, a serif for the argument and a mono for the evidence. Case studies carry the weight: the problem, the constraints, what was measured, what shipped.

For: product engineers, staff and principal engineers, infrastructure and platform people, technical founders.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Statement hero, availability line, selected work rows with metrics, capability grid, writing list, contact block |
| `work.html` | The full index with a working discipline filter and an outcome column |
| `case-ridge.html` | Case study: hero, facts table, problem, constraints, what shipped, measured results, pull quote, next project |
| `case-tessellate.html` | Case study in the same structure, different shape of work |
| `case-harbor.html` | Case study in the same structure, infrastructure and migration |
| `about.html` | Portrait, biography, timeline, tooling, references |
| `contact.html` | Contact form with inline validation, direct details, current availability |

`cv.pdf` is included as a generated PDF you can replace with your own.

## Design system

- **Type:** IBM Plex Sans, Plex Serif and Plex Mono, all self-hosted in `assets/fonts` with a `fonts.css` map. Serif for statements, sans for body, mono for numbers, labels and tables.
- **Colour:** warm paper `#fbfaf6`, ink `#16150f`, one blue accent `#1a4fd6` and a highlighter yellow `#f2e34a` used sparingly. Every token sits in `:root` in `assets/css/main.css`, with a full dark palette under `html[data-theme="dark"]`.
- **Layout:** a 1240px measure with generous gutters, numbered section headers, hairline rules instead of boxes, and asymmetric two-column case pages.
- **Dark mode:** a real toggle in the header that writes `data-theme` to `<html>` and remembers the choice in `localStorage`. It respects the visitor's system preference on first visit.
- **Interactions:** the work filter on `work.html` hides rows by discipline without a page reload; the contact form validates on submit and shows field-level errors; scroll reveals and hover states throughout. All motion switches off under `prefers-reduced-motion`.

## Customising it

1. **Colour** — change `--accent`, `--mark` and the paper/ink pair in `:root`; the dark palette is the second block in the same file.
2. **Type** — swap the three families in `assets/fonts/fonts.css` and the `--sans`, `--serif`, `--mono` variables.
3. **Work rows** — each project is a `<li>` on `index.html` and `work.html`; the filter reads `data-discipline` on the row, so add a value and a matching filter button and it works.
4. **Case studies** — duplicate a `case-*.html` file, keep the section order, replace the facts table and the metrics.
5. **Contact form** — opens the visitor's mail app by default. Set `data-endpoint` on the `<form>` to a Formspree, Web3Forms or custom endpoint to collect messages directly.
6. **CV** — replace `cv.pdf` with your own export.

## Deploying

Any static host. Cloudflare Pages from this folder:

```bash
npx wrangler pages deploy . --project-name your-project
```

## Accessibility and performance

Semantic landmarks, skip link, visible focus rings, labelled fields with `aria-live` error text, `width`/`height` on every image, lazy loading below the fold, self-hosted fonts with `font-display: swap`. Tested at 360, 768, 1024 and 1440+.

## Content

All projects, employers, metrics and references are sample content for the demo. Replace them before publishing.

## Licence

One licence per end product. No resale or redistribution of the template itself.

---

Built by [Kodgrid](https://github.com/kodgrid).
