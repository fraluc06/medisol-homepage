---
name: Medisol S.r.l.
description: Sistemi in alluminio per l'involucro edilizio dal 1980 — Portale istituzionale e catalogo tecnico B2B.
colors:
  cobalt-blue: "#075da8"
  cobalt-dark: "#074b87"
  abyssal-navy: "#062e50"
  midnight-ink: "#082238"
  ice-tint: "#eaf3fb"
  signal-yellow: "#f3f51b"
  yellow-tint: "#fdffdc"
  slate-ink: "#102638"
  technical-slate: "#4a5560"
  hairline: "#dce5ec"
  border-strong: "#c2d1de"
  aluminum-surface: "#f5f8fa"
  pure-white: "#ffffff"
typography:
  display:
    fontFamily: "Manrope, Avenir Next, Segoe UI, sans-serif"
    fontSize: "clamp(2rem, 3.6vw, 3.1rem)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Manrope, Avenir Next, Segoe UI, sans-serif"
    fontSize: "clamp(1.55rem, 2.5vw, 2.15rem)"
    fontWeight: 800
    lineHeight: 1.12
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Manrope, Avenir Next, Segoe UI, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Manrope, Avenir Next, Segoe UI, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "Manrope, Avenir Next, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0em"
  subhead:
    fontFamily: "Manrope, Avenir Next, Segoe UI, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  lead:
    fontFamily: "Manrope, Avenir Next, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  caption:
    fontFamily: "Manrope, Avenir Next, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0em"
  micro:
    fontFamily: "Manrope, Avenir Next, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.04em"
rounded:
  sm: "0px"
  md: "0px"
  lg: "0px"
spacing:
  xs: "0.55rem"
  sm: "0.75rem"
  md: "1.25rem"
  lg: "1.75rem"
  xl: "2.25rem"
  section: "clamp(3rem, 5.5vw, 4.75rem)"
components:
  button-primary:
    backgroundColor: "{colors.cobalt-blue}"
    textColor: "{colors.pure-white}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.85rem 1.4rem"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-dark}"
  button-yellow:
    backgroundColor: "{colors.signal-yellow}"
    textColor: "{colors.abyssal-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.85rem 1.4rem"
  button-outline:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.midnight-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.85rem 1.4rem"
  button-outline-light:
    backgroundColor: "transparent"
    textColor: "{colors.pure-white}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.85rem 1.4rem"
  card-line:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.sm}"
    padding: "1.75rem"
  hero-panel:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.sm}"
    padding: "1.75rem"
---

# Design System: Medisol S.r.l.

## Overview

**Creative North Star: "The Extruded Aluminum Blueprint"**

The Medisol design system translates forty-six years of architectural aluminum engineering into a crisp, zero-radius B2B interface. Built for window fabricators, installers, and specifiers, it rejects decorative softness in favor of structural clarity: pure white canvases (`#ffffff`), cool anodized-aluminum surface bands (`#f5f8fa`), and deep structural navy sections (`#062e50`) anchored by 1px hairline rules and 4px architectural accent bars.

Every interaction is fast, legible, and direct. Technical data—thermal transmittance values, wind-load classes, product codes, and warehouse contacts—is formatted with tabular numerals and arranged in unornamented specification tables and numbered indexes. Primary actions lead unequivocally to the external B2B e-commerce portal (`ecommerce.medisol.it`) and downloadable technical catalogs.

**Key Characteristics:**
- Strict `0px` squared geometry across every button, card, table, and container.
- Zero drop shadows; depth is established solely through 1px borders, 4px structural accent edges, and surface alternation.
- Self-hosted `Manrope` variable typography with tight display tracking (`-0.025em`) and `tabular-nums` on technical figures.
- High-contrast cobalt blue (`#075da8`) for primary actions and signal yellow (`#f3f51b`) reserved for dark-band B2B portal CTAs and structural dividers.

## Colors

A disciplined industrial palette pairing cool architectural neutrals with authoritative cobalt and abyssal navy blues, punctuated by high-visibility signal yellow.

### Primary
- **Cobalt Blue** (`#075da8`): Primary brand accent used for primary CTA buttons, active navigation indicators, specification highlights, card hover borders, and inline text links.
- **Cobalt Dark** (`#074b87`): Hover state for primary cobalt buttons.
- **Abyssal Navy** (`#062e50`): Background for the top utility strip, subpage banners, skip-link, and the dark B2B Area Riservata band; also serves as ink on Signal Yellow buttons.
- **Midnight Ink** (`#082238`): High-contrast dark navy used for `h1`–`h4` headings, table header labels, mobile menu toggle bars, and outline button text.
- **Ice Tint** (`#eaf3fb`): Subtle cool blue tint token for soft blue highlights.

### Secondary
- **Signal Yellow** (`#f3f51b`): High-visibility accent reserved for the `Area Riservata` CTA button on dark navy backgrounds, the 4px structural border on `.reserved-band` and `.page-banner`, and hover highlights on dark-ground links.
- **Yellow Tint** (`#fdffdc`): Pale yellow tint token paired with the signal yellow family.

### Neutral
- **Slate Ink** (`#102638`): Default body copy color on light surfaces.
- **Technical Slate** (`#4a5560`): Muted secondary copy, descriptions, table cell values, and footer links.
- **Hairline Border** (`#dce5ec`): Primary 1px structural divider for cards, table cells, section headers, and list rows.
- **Structural Border** (`#c2d1de`): Stronger 1px border used for outline buttons, swatch selectors, scrollbar thumbs, and the 2px numbered index divider.
- **Aluminum Surface** (`#f5f8fa`): Secondary background for alternating sections (`.section--surface`), `.spec-table` headers, contact boxes, and the footer.
- **Pure White** (`#ffffff`): Default page background (`--page`) and elevated card surface (`--card`).

### Named Rules
**The Structural Accent Rule.** Signal Yellow (`#f3f51b`) is never used as a page background or decorative fill on light surfaces; it appears only as a 4px architectural border on dark bands or as the high-contrast CTA button inside dark navy sections.
**The Hairline Separation Rule.** Adjacent surfaces and rows are separated by 1px borders (`#dce5ec` or `#c2d1de`), never by drop shadows or blurred dividers.

## Typography

**Display Font:** Manrope (with Avenir Next, Segoe UI, sans-serif fallback)
**Body Font:** Manrope (with Avenir Next, Segoe UI, sans-serif fallback)

**Character:** Self-hosted `Manrope` (variable weights `400`–`800`, Latin and Latin-Extended WOFF2) delivers geometric precision with open counters that remain legible at dense technical table sizes and authoritative at display scale.

### Hierarchy
- **Display** (`800`, `clamp(2rem, 3.6vw, 3.1rem)`, `1.12` line-height, `-0.025em` tracking): Hero `h1` headlines with `text-wrap: balance`.
- **Headline** (`800`, `clamp(1.55rem, 2.5vw, 2.15rem)`, `1.12` line-height, `-0.025em` tracking): Section `h2` titles and subpage banner headings.
- **Title** (`800`, `1.2rem`, `1.25` line-height, `-0.025em` tracking): Card `h3` headings and contact box titles.
- **Body** (`400`, `16px`, `1.6` line-height): Standard reading copy constrained to `max-width: 68ch` (`56ch`–`58ch` in section headers and hero leads).
- **Label** (`700`, `0.9375rem`, `1` line-height): Rectangular buttons (`.btn`) and primary navigation links (`600` weight in header, `700` on active/CTAs).

### Named Rules
**The Tabular Data Rule.** All product codes, years (`1980 – 2026`), thermal/wind-load metrics, telephone numbers, and `P. IVA` strings must apply `.tabular` (`font-variant-numeric: tabular-nums`) so columns and specifications align vertically.

## Layout

Content is centered within a `1240px` maximum container (`width: min(1240px, calc(100% - 2.5rem))`), maintaining `1.25rem` horizontal breathing room on narrow viewports. Sections alternate cleanly between pure white, cool aluminum (`#f5f8fa` with 1px top/bottom borders), and abyssal navy (`#062e50`), paced with fluid vertical padding (`clamp(3rem, 5.5vw, 4.75rem)`).

Primary grid structures observed in the build:
- **Hero Split (`hero-grid`)**: `1.25fr 0.9fr` asymmetric two-column grid with `2.5rem` gap, collapsing to `1fr` at `<= 1024px`.
- **Showcase Split (`split-showcase`)**: `1.15fr 0.85fr` grid (`2.25rem` gap) pairing the `Persiana Medisol` media/spec card with the numbered `ALL.CO` systems index, collapsing to `1fr` at `<= 1024px`.
- **Product Lines & Contact Strip (`lines-grid`, `contact-strip`)**: 3-column equal grid (`1.25rem` gap), stepping down to 2 columns at `<= 1024px` and 1 column at `<= 680px`.
- **Footer Grid (`footer-grid`)**: `1.4fr 1fr 1fr 1fr` (`2.5rem` gap), stepping to `1fr 1fr` at `<= 960px` and `1fr` at `<= 600px`.
- **Navigation Drawer**: Horizontal desktop nav collapses into a full-width dropdown drawer with a `42px × 42px` hamburger toggle at `<= 1080px`.

## Elevation & Depth

This system uses **no shadows**. Zero `box-shadow` declarations exist in the codebase. Hierarchy and spatial separation are achieved entirely through flat tonal contrast, 1px hairline borders (`#dce5ec`, `#c2d1de`), and 4px solid top or bottom accent bars (`#075da8` on utility panels, `#f3f51b` on dark navy bands).

### Named Rules
**The Zero-Shadow Blueprint Rule.** Surfaces remain completely flat at rest and on hover; interactive state changes are signaled exclusively by crisp `140ms ease` border-color, background-color, and text-color shifts.

## Shapes

Every element in the Medisol system adheres to a strict **0px corner radius** (`--radius-sm: 0px`, `--radius-md: 0px`, `--radius-lg: 0px`). Buttons, cards, image frames, swatch selectors, technical tables, and floating B2B panels share sharp 90-degree corners reminiscent of extruded aluminum profiles and technical CAD drawings.

### Named Rules
**The Squared Extrusion Rule.** Never apply `border-radius` above `0px` to any button, card, image container, or input; sharp 90-degree corners are mandatory across all surfaces.

## Components

### Buttons
Architectural rectangular controls with `0px` radius, `0.85rem 1.4rem` padding, `0.9375rem` bold Manrope text, and `140ms ease` color transitions.
- **Shape:** Squared (`0px` radius) with `1px solid transparent` base border.
- **Primary (`.btn--primary`):** `#075da8` background, `#ffffff` text, `0.85rem 1.4rem` padding.
- **Hover / Focus:** Primary shifts to `#074b87`; all interactive elements receive a `2px solid #075da8` outline with `2px` offset on `:focus-visible`.
- **Secondary / Outline (`.btn--outline`, `.btn--outline-light`, `.btn--yellow`):** `.btn--outline` pairs `#ffffff` background with `#082238` text and `#c2d1de` border (shifts to `#075da8` on hover). `.btn--outline-light` uses transparent background, `#ffffff` text, and `rgba(255, 255, 255, 0.42)` border on dark sections. `.btn--yellow` uses `#f3f51b` background with `#062e50` text (`#e2e40f` on hover) for high-visibility B2B portal CTAs on dark navy bands.

### Cards / Containers
Flat white or aluminum-surface boxes framed by 1px borders and generous `1.75rem` internal padding.
- **Corner Style:** Squared (`0px` radius).
- **Background:** `#ffffff` for `.line-card`, `.hero-panel`, `.persiana-box`, and `.systems-index`; `#f5f8fa` for `.contact-box` and `.b2b-aside`.
- **Shadow Strategy:** None (flat).
- **Border:** `1px solid #dce5ec` default; `#c2d1de` with a `4px solid #075da8` top accent bar for `.hero-panel` and `.b2b-aside`. `.line-card` shifts border color to `#075da8` on hover.
- **Internal Padding:** `1.75rem` (`1.5rem` on `.contact-box`).

### Technical Tables
Structured specification grids (`.spec-table`) with `1px solid #dce5ec` outer and inner cell borders, `0.9rem 1.1rem` cell padding, and `tabular-nums`. Header cells (`th`, `38%` width) sit on `#f5f8fa` with `#082238` bold text and a `1px solid #dce5ec` right border; data cells (`td`) use `#4a5560` text.

### Navigation
Sticky two-tier header (`.site-header`, `border-bottom: 1px solid #dce5ec`):
- **Top Strip (`.top-strip`):** `#062e50` background, `0.8125rem` text in `#d6e4f0`, displaying the 46-year badge and direct phone/email links (`#f3f51b` on hover).
- **Main Nav Bar (`.nav-bar`):** `72px` minimum height on `#ffffff`, pairing the Medisol logo (`36px` height) with `0.9375rem` (`600` weight) horizontal links that underline in `2px solid #075da8` on hover/active, anchored by a compact `Area Riservata` primary button (`0.7rem 1.15rem` padding). Collapses at `<= 1080px` into a `2px solid #075da8` bottom-bordered drawer.

### Interactive Swatch Showcase & Numbered Index
- **Persiana Showcase (`.persiana-box`):** Asymmetric two-column card (`0.95fr 1.05fr`) pairing a `1:1` product image on `#f5f8fa` with a 3-column finish selector (`.swatch-btn`, `0.75rem` bold, `1px solid #c2d1de`, active state `#075da8` fill with `#ffffff` text).
- **Systems Index (`.systems-index`):** Ordered list of `ALL.CO` systems where each `.systems-row` pairs a bold tabular index number (`1.125rem`, `#075da8`, separated by a `2px solid #c2d1de` right border) with system name, category, and directional arrow.

## Do's and Don'ts

### Do:
- **Do** enforce `0px` border-radius on every button, card, table, and container (`--radius-sm/md/lg: 0px`).
- **Do** use `.tabular` (`font-variant-numeric: tabular-nums`) on all technical specifications, dates, product codes, and contact numbers.
- **Do** separate surfaces and table rows with `1px solid #dce5ec` or `#c2d1de` borders rather than shadows.
- **Do** direct all B2B portal / Area Riservata actions to `https://ecommerce.medisol.it` using `.btn--primary` on light surfaces or `.btn--yellow` on `.section--deep` (`#062e50`) bands.

### Don't:
- **Don't** introduce `box-shadow` or rounded pill shapes (`border-radius > 0px`) anywhere in the interface.
- **Don't** use Signal Yellow (`#f3f51b`) as a large background fill or on white backgrounds where contrast fails.
- **Don't** build on-site login forms or e-commerce checkout flows; the showcase site strictly routes authenticated B2B tasks to `ecommerce.medisol.it`.
- **Don't** invent placeholder prices, testimonials, or unverified certifications not present in `src/data/medisol.ts`.
