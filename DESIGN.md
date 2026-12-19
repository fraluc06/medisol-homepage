---
name: Medisol
description: Sistemi in alluminio per l'involucro edilizio dal 1980 — Portale istituzionale e catalogo tecnico B2B.
colors:
  cobalt-blue: "#1d57a5"
  cobalt-dark: "#074b87"
  abyssal-navy: "#062e50"
  midnight-ink: "#082238"
  ice-tint: "#eaf3fb"
  signal-yellow: "#f3ea5d"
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
  section: "clamp(2.5rem, 4vw, 3.5rem)"
components:
  button-primary:
    backgroundColor: "{colors.cobalt-blue}"
    textColor: "{colors.pure-white}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.85rem 1.4rem"
  button-primary-hover:
    backgroundColor: "{colors.cobalt-dark}"
  button-outline:
    backgroundColor: "{colors.pure-white}"
    textColor: "{colors.midnight-ink}"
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

# Design System: Medisol

<!-- impeccable:design-map -->
Name: Medisol
Colors: primary: cobalt-blue #1d57a5; secondary: signal-yellow #f3ea5d; neutral: slate-ink #102638; primary: cobalt-dark #074b87; primary: abyssal-navy #062e50; primary: midnight-ink #082238 (+6 more in the sidecar)
Fonts: Manrope (display, headline, title, body, label, subhead, lead, caption, micro)
Type sizes: display clamp(2rem, 3.6vw, 3.1rem), headline clamp(1.55rem, 2.5vw, 2.15rem), title 1.2rem, body 16px, label 0.9375rem, subhead 1.25rem, lead 1.125rem, caption 0.875rem, micro 0.75rem
Spacing: xs 0.55rem, sm 0.75rem, md 1.25rem, lg 1.75rem, xl 2.25rem, section clamp(2.5rem, 4vw, 3.5rem)
Radius: sm 0px, md 0px, lg 0px
North Star: "The Extruded Aluminum Blueprint"
Rules:
- The Structural Accent Rule. Signal Yellow (`#f3ea5d`) is never used as a page background or decorative fill on light surfaces; it is limited to the logo ring, focus indicators on dark surfaces, dark-ground link hover, and the left edge of the privacy note.
- The Hairline Separation Rule. Adjacent surfaces and rows are separated by 1px borders (`#dce5ec` or `#c2d1de`), never by drop shadows or blurred dividers.
- The Tabular Data Rule. All product codes, years (`1980 – 2026`), thermal/wind-load metrics, telephone numbers, and `P. IVA` strings must apply `.tabular` (`font-variant-numeric: tabular-nums`) so columns and specifications align vertically.
- The Zero-Shadow Blueprint Rule. Surfaces remain completely flat at rest and on hover; interactive state changes are signaled exclusively by crisp `140ms ease` border-color, background-color, and text-color shifts.
- The Squared Extrusion Rule. Never apply `border-radius` above `0px` to any button, card, image container, or input; sharp 90-degree corners are mandatory across all surfaces.
Don't:
- Don't introduce `box-shadow` or rounded pill shapes (`border-radius > 0px`) anywhere in the interface.
- Don't use Signal Yellow (`#f3ea5d`) as a large background fill or on white backgrounds where contrast fails.
- Don't build on-site login forms or e-commerce checkout flows; the showcase site strictly routes authenticated B2B tasks to `ecommerce.medisol.it`.
- Don't invent placeholder prices, testimonials, or unverified certifications not present in `src/data/medisol.js`.
Do:
- Do enforce `0px` border-radius on every button, card, table, and container (`--radius-sm/md/lg: 0px`).
- Do use `.tabular` (`font-variant-numeric: tabular-nums`) on all technical specifications, dates, product codes, and contact numbers.
- (+2 more)
Components (9): Buttons, Technical Tables, Navigation, Primary Button, Outline Button, Product Line Card, B2B Portal Panel, Primary Navigation Bar, Technical Spec Table
Full: .impeccable/design-full.md (read a section when you need its detail)
