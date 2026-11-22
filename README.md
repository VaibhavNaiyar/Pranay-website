# Lotus Clothing Co. — Next.js

The production build of the Lotus Clothing Co. one-page site.

Next.js 16 (App Router) · React 19 · TypeScript · no CSS framework.

---

## Running it

```bash
npm install     # already done
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
npx eslint .    # lint
```

---

## Where to make changes

**Almost every change you will want is in one file: [`lib/content.ts`](lib/content.ts).**

Fabric list, GSM bands, compositions, process stages, infrastructure capabilities,
FAQ, phone, email, stats, hero copy — all of it is typed data there. Components hold
no copy at all.

Adding a fabric is one object in the `constructions` array. The family chip counts,
the filter, and the family totals all derive from that array, so they update
automatically and cannot fall out of sync with the grid.

| To change | Edit |
|---|---|
| Any copy, number, fabric, FAQ, contact detail | `lib/content.ts` |
| Colours, type scale, spacing, breakpoints | `app/globals.css` (tokens at the top) |
| Section order | `app/page.tsx` |
| A section's layout | its file in `components/` |
| A knit diagram | `components/KnitPatterns.tsx` |

---

## Structure

```
app/
  layout.tsx          fonts (next/font), metadata
  page.tsx            composes the sections in order
  globals.css         the whole design system — tokens, components, responsive

components/
  layout/
    Header.tsx        client · sticky state, mobile nav
    Footer.tsx
    Section.tsx       the shared section scaffold — every section uses it
    Wordmark.tsx      logo lockup, used by header and footer
  sections/
    Hero.tsx          Products.tsx *      Manufacturing.tsx
    Infrastructure.tsx About.tsx          Quality.tsx
    Faq.tsx *         Contact.tsx *
  ui/
    Icons.tsx         shared glyphs + infrastructure line icons
    Counter.tsx *     count-up
    KnitPatterns.tsx  the eight SVG knit structures
    WhatsApp.tsx      fab + inline block, one link definition
  fx/
    ScrollFx.tsx *    scroll reveal + scrollspy

lib/
  content.ts          ALL copy and data
  sections.ts         section order, anchor ids, nav labels, eyebrow numbers
```

`*` = client component. Everything else is a server component, and the whole page
prerenders to static HTML.

### Two files own everything

- **`lib/content.ts`** — what the site *says*.
- **`lib/sections.ts`** — what sections exist, in what order, under what anchor and nav label.

`sections.ts` derives the header nav, the footer nav and the numbered eyebrows
(`03 / Infrastructure`). Reordering that one array reorders the nav and renumbers every
eyebrow automatically — there are no hardcoded section numbers left in any component.

`Section.tsx` renders the eyebrow / heading / lede and either the full-width body or the
two-column split, so vertical rhythm and heading hierarchy exist in exactly one place.
Only `Hero` writes its own `<section>`, because its layout genuinely differs.


## Palette

Anchored on **PANTONE 11-4201 Cloud Dancer** — the Colour of the Year 2026, the first white
Pantone has ever chosen, and a TCX (Fashion/Home/Interiors) colour, so it is a *textile*
reference rather than a screen one. The band and recess step down through the 2026
"quiet luxury" champagne ramp.

The accent follows the B2B finding that a restrained neutral base plus **one** saturated
accent converts best, and that a confident orange is the accent that works for industrial
buyers. Burnt sienna is also a 2026 textile direction, so on a dye house it reads as a dye
rather than an alert.

| Role | Hex | Notes |
|---|---|---|
| Page ground | `#F0EEE9` | Pantone Cloud Dancer |
| Band | `#EBE4D6` | champagne |
| Card | `#FBFAF7` | raised |
| Recess / swatch bed | `#DDD4C0` | |
| Hairline | `#DCD4C3` · `#C5B89F` | |
| Ink | `#1C1917` · `#443E34` · `#5D564A` · `#6A6252` | warm, not blue-black |
| **Accent** | `#A34B1E` | actions and live values only |
| Ink panel | `#1C1917` | one deliberate dark card |
| Family colour | `#7A6A25` cotton · `#234B6E` PC · `#2F5A55` polyester | carries the taxonomy |
| WhatsApp | `#157F3F` | deepened — white on brand `#25D366` is 2.3:1, which fails AA |

Every text tone was checked against **every surface it can actually land on** (ground, band and
card), not just the lightest — the tightest pair is 4.63:1 and all 25 pairs pass WCAG AA.
---
## Decisions worth knowing

**No Tailwind.** The design leans on things Tailwind expresses badly: `font-stretch` on a
variable width axis, 1px-gap grids that fake hairline borders, SVG `<pattern>` fills, and a
token system consumed by both CSS and data attributes. Utility classes would have made this
harder to read and riskier to port. The design system lives in `globals.css` as plain CSS with
custom properties, which is also why changing a colour is a one-line edit.

**Fonts via `next/font`.** Archivo is loaded with its `wdth` axis (`font-stretch: 62%–125%`)
because the design runs it expanded at 116–124% for the numerals. Self-hosted at build time,
so there is no render-blocking request to Google and no layout shift.

**`ScrollFx` queries the DOM instead of wrapping components.** The grids rely on 1px gaps
between *direct* children to draw their hairlines — a wrapper `<div>` around each card would
break every one of them. So the reveal is applied by selector from one mounted effect.

**The counter writes to the DOM, not to state.** The value changes ~60×/second and none of
those frames need a React render. It also means the real number (`30+`, `100+`) is in the
server-rendered HTML for crawlers and for no-JS visitors — it animates from zero only once
JS takes over.

**The accordion animates with `grid-template-rows: 0fr → 1fr`,** so there is no JS height
measurement and it reflows correctly when the viewport changes mid-open.

---

## Still to do

- **The enquiry form does not send anything.** It validates and shows a success state, and
  the footer says so. Needs a route handler + an email service (Resend/SES) or a form
  service. This is the main thing standing between the mockup and a live site.
- Real photography for Infrastructure and Range
- A real logo file (currently a typeset `L` mark)
- `metadataBase` + an OG image once the domain is known
- Analytics

---

## Note on `AGENTS.md` / `CLAUDE.md`

Both are generated by Next 16 itself and re-written by `next dev`. Deleting them just
re-creates them. Leave them committed.
