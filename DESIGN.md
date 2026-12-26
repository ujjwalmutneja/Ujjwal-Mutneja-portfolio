---
name: "Ujjwal Mutneja — Futuristic Developer Universe"
description: "Dark-graphite glassmorphic design system with electric cyan, sky blue, and violet accents for Ujjwal Mutneja's 3D developer portfolio and UrbanInk Studios."
---

## Overview

A futuristic, dark-graphite developer universe paired with refined glassmorphism and precision technical typography. The interface communicates both deep systems engineering rigor (backend architecture, real-time sockets, database optimization) and creative frontend craftsmanship (UrbanInk Studios). Every surface steps outward from deep obsidian graphite (`#0C0E13` / `#111318`) through translucent frosted glass panels (`#1A1B21` / `#1E1F25`) lit by electric sky blue (`#38BDF8`), cyan (`#3CE0FB`), and violet (`#D0BCFF` / `#571BC1`).

## Colors

The palette anchors on deep graphite surfaces rather than pure `#000000` to prevent light-text halation. Electric sky blue (`primary-container` / `primary`) drives primary actions and active telemetry, violet (`secondary` / `secondary-container`) highlights creative studio and 3D depth accents, and cyan (`tertiary`) marks real-time systems and code nodes.

```yaml
colors:
  primary: "#8ED5FF"
  on-primary: "#00354A"
  primary-container: "#38BDF8"
  on-primary-container: "#004965"
  secondary: "#D0BCFF"
  on-secondary: "#3C0091"
  secondary-container: "#571BC1"
  on-secondary-container: "#C4ABFF"
  tertiary: "#3CE0FB"
  on-tertiary: "#00363E"
  tertiary-container: "#00C3DD"
  on-tertiary-container: "#004B56"
  error: "#FFB4AB"
  on-error: "#690005"
  error-container: "#93000A"
  on-error-container: "#FFDAD6"
  background: "#111318"
  on-background: "#E2E2E9"
  surface: "#111318"
  surface-dim: "#111318"
  surface-bright: "#37393F"
  surface-container-lowest: "#0C0E13"
  surface-container-low: "#1A1B21"
  surface-container: "#1E1F25"
  surface-container-high: "#282A2F"
  surface-container-highest: "#33353A"
  on-surface: "#E2E2E9"
  surface-variant: "#3E484F"
  on-surface-variant: "#BDC8D1"
  outline: "#87929A"
  outline-variant: "#3E484F"
  inverse-surface: "#E2E2E9"
  inverse-on-surface: "#2E3036"
  inverse-primary: "#00668A"
  shadow: "#000000"
  scrim: "#000000"
```

## Typography

**Wix Madefor Display** powers geometric, architectural headlines with tight tracking. **Instrument Sans** delivers crisp, highly legible body copy across technical descriptions and case studies. **Spline Sans Mono** handles code snippets, tech stack tags, telemetry metrics, and terminal labels.

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 70px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.75px
  display-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 50px
    letterSpacing: -0.75px
  display-md-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Wix Madefor Display"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.1px
  body-sm:
    fontFamily: "Instrument Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.15px
  label-lg:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0.25px
  label-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
  label-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.5px
```

## Layout & Spacing

A 12-column responsive grid within a `max-w-7xl` (`1280px`) container, using an 8px base rhythm (`4px` micro-step). Sections breathe with generous vertical rhythm (`96px`–`128px` on desktop, `64px` on mobile) so 3D scenes and project mockups have clear focal separation.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 80px
  page-margin: 24px
```

## Elevation & Depth

Depth is built through tonal surface stepping (`surface-container-lowest` → `surface-container-low` → `surface-container` → `surface-container-high`) combined with frosted glassmorphism (`backdrop-blur-xl`, subtle `1px` `outline-variant` borders at low opacity) and restrained electric blue/violet rim lighting on interactive focus.

## Shapes

Architectural, precision-chamfered feel using medium-to-large radii: `12px`–`16px` for cards and project frames, `8px` for buttons and inputs, and `9999px` pills for tech stack chips and navigation docks.

```yaml
rounded:
  sm: 6px
  DEFAULT: 10px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, spatial, and responsive. Interactive hover states and 3D tilt reactions respond within `150ms`, while scroll-revealed sections and case-study drawers decelerate smoothly over `350ms`. All animations respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and color.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 350ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

Direct, technically credible, and builder-focused. Copy pairs concrete engineering capabilities (REST APIs, Socket.IO, SQL optimization, JWT) with business outcomes for clients (Naresh Book Depot, Avni Organics, UrbanInk Studios). Avoids empty buzzwords; action labels state exact destinations (`Explore My Work`, `Let's Connect`, `Inspect Case Study`, `Live Demo`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
