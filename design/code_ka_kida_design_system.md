---
name: "Code Ka Kida — Cobalt & Amber Studio"
description: "Editorial-technical design system for Code Ka Kida's software services and product studio website, pairing Fraunces serif headlines with crisp Geologica body copy, cobalt primary actions, and warm amber accents."
---

## Overview

Code Ka Kida is an engineering-led software services studio and product lab specializing in custom e-Commerce platforms, bespoke CRMs, and ready-to-deploy SaaS modules. The interface balances warm editorial authority with tactile software precision—built for founders, CTOs, and retail operations leaders evaluating technical partners.

The visual direction blends **Editorial Minimalism** with **Tactile Studio** framing: generous breathing room, crisp 1.5px ink-tinted borders, subtle offset shadows on interactive cards, and high-contrast light surfaces punctuated by saturated cobalt and warm amber.

## Colors

The palette pairs a deep **Cobalt** primary (`#0037B0` / `#1D4ED8`) for primary actions and structural anchors with a **Warm Amber** accent (`#D97706`) used sparingly for highlights, product badges, and key status callouts.

- **Primary:** Cobalt blue for primary CTAs, active navigation indicators, and key interactive states.
- **Secondary:** Muted slate-indigo for supporting labels, secondary tags, and subtle structural accents.
- **Tertiary / Accent:** Warm amber (`#D97706`) and deep burnt-amber (`#6B3700`) for product highlights and studio craft callouts.
- **Surfaces:** Cool-tinted off-white (`#FAF8FF`) with crisp white (`#FFFFFF`) elevated cards and `#F3F2FE` / `#EDEDF9` tonal containers.

```yaml
colors:
  accent: "#D97706"
  accent-soft: "#FFEDE3"
  success: "#15803D"
  on-success: "#FFFFFF"
  light:
    primary: "#0037B0"
    on-primary: "#FFFFFF"
    primary-container: "#1D4ED8"
    on-primary-container: "#FFFFFF"
    secondary: "#4D5B94"
    on-secondary: "#FFFFFF"
    secondary-container: "#B0BEFE"
    on-secondary-container: "#1D2C63"
    tertiary: "#6B3700"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#8D4B00"
    on-tertiary-container: "#FFCBA3"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF8FF"
    on-background: "#1A1B23"
    surface: "#FAF8FF"
    surface-dim: "#D9D9E5"
    surface-bright: "#FAF8FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F3F2FE"
    surface-container: "#EDEDF9"
    surface-container-high: "#E8E7F3"
    surface-container-highest: "#E2E1ED"
    on-surface: "#1A1B23"
    surface-variant: "#E0E1F4"
    on-surface-variant: "#434655"
    outline: "#747686"
    outline-variant: "#C4C5D7"
    inverse-surface: "#2E3039"
    inverse-on-surface: "#F0F0FB"
    inverse-primary: "#B7C4FF"
  dark:
    primary: "#B7C4FF"
    on-primary: "#002682"
    primary-container: "#1D4ED8"
    on-primary-container: "#CAD3FF"
    secondary: "#B7C4FF"
    on-secondary: "#1D2C63"
    secondary-container: "#35437B"
    on-secondary-container: "#A4B2F1"
    tertiary: "#FFB77D"
    on-tertiary: "#4D2600"
    tertiary-container: "#8D4B00"
    on-tertiary-container: "#FFCBA3"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#11131B"
    on-background: "#E2E1ED"
    surface: "#11131B"
    surface-dim: "#11131B"
    surface-bright: "#373942"
    surface-container-lowest: "#0C0E16"
    surface-container-low: "#1A1B23"
    surface-container: "#1E1F27"
    surface-container-high: "#282932"
    surface-container-highest: "#33343D"
    on-surface: "#E2E1ED"
    surface-variant: "#434655"
    on-surface-variant: "#C4C5D7"
    outline: "#8E90A0"
    outline-variant: "#434655"
    inverse-surface: "#E2E1ED"
    inverse-on-surface: "#2E3039"
    inverse-primary: "#2151DA"
```

## Typography

A three-font editorial-technical system: **Fraunces** brings expressive, high-craft serif authority to display and section headlines; **Geologica** delivers clean humanist legibility for UI and body copy; **Azeret Mono** grounds technical specs, metrics, and code tags.

```yaml
typography:
  display-lg:
    fontFamily: "Fraunces"
    fontSize: 56px
    fontWeight: 600
    lineHeight: 64px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Fraunces"
    fontSize: 32px
    fontWeight: 600
    lineHeight: 38px
    letterSpacing: -0.6px
  display-md:
    fontFamily: "Fraunces"
    fontSize: 44px
    fontWeight: 600
    lineHeight: 52px
    letterSpacing: -0.8px
  display-md-mobile:
    fontFamily: "Fraunces"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Fraunces"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Fraunces"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.3px
  headline-md:
    fontFamily: "Fraunces"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Geologica"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Geologica"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Geologica"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Geologica"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Geologica"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Geologica"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Azeret Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Azeret Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.5px
```

## Layout & Spacing

Desktop screens use a **Fixed-Max-Width Grid** (`max-w-7xl`, 1280px frame) with a 12-column CSS Grid, `24px` gutters, and `48px` horizontal page margins. Mobile screens collapse to a single-column fluid grid with `16px` gutters and `20px` margins. Vertical rhythm follows an 8px base step with `64px` between major page sections.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 48px
```

## Elevation & Depth

Tactile Studio framing combines **tonal surface layering** (`surface` -> `surface-container-low` -> `surface-container-lowest`) with **crisp 1.5px outline borders** (`outline-variant` or `on-surface` on featured cards) and subtle, tight offset shadows (`shadow-[4px_4px_0px_0px_rgba(26,27,35,0.08)]`) rather than blurry drop shadows or glassmorphism.

## Shapes

Cards use a crisp `12px` radius (`rounded-md`), while buttons, inputs, and interactive controls use `8px` (`rounded`) for a grounded, engineered feel. Status pills and avatars use `9999px` (`rounded-full`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and mechanical. Interactive controls respond in `120ms` with subtle `translateY(-1px)` or color transitions. Page sections and drawers enter over `220ms` with ease-out deceleration. Never animate layout properties.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Direct, outcome-led, technically grounded, and approachable. Speaks like a senior engineering partner ("We build custom e-Commerce engines and CRMs that fit how you actually sell"), never generic agency buzzwords ("Reimagine", "Seamlessly", "Elevate").
- **Capitalisation:** Sentence case for headings, buttons, and navigation labels; uppercase `Azeret Mono` only for short technical tags or metrics.
- **Button and action labels:** Verb-led outcome phrases (`Request a Quote`, `Book a Discovery Call`, `Explore KidaCommerce`, `Send Project Brief`).
- **Numbers & specs:** Use `tabular-nums` for all metrics, pricing estimates, uptime figures, and timelines.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
