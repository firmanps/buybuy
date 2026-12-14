---
name: "BuyBuy Design System"
description: "Clean, minimalist sky-blue design system for the BuyBuy multi-vendor e-commerce marketplace across Customer, Seller, and Admin experiences."
---

## Overview

BuyBuy is a modern, trustworthy, and uncluttered multi-vendor e-commerce marketplace serving three distinct user roles—Customer, Seller, and Admin—under one unified visual language. Inspired by the utility of leading Southeast Asian marketplaces like Tokopedia and Shopee, BuyBuy strips away visual noise in favor of crisp white surfaces, clear typographic hierarchy, and purposeful sky-blue accents.

The interface follows a **Minimalist & Modern SaaS** aesthetic:
- **Clarity over clutter:** Generous breathing room, crisp 1px borders (`#E2E8F0`), and clean alignment keep product grids and dense operational tables effortless to scan.
- **Brand mark:** A minimalist sky-blue shopping bag icon with a subtle geometric letter `B` motif, paired with clean `Plus Jakarta Sans` wordmark typography.
- **Strict Do's and Don'ts:**
  - **Do** use English for all UI copy and Indonesian Rupiah (`Rp`) formatted with dot thousands separators (e.g., `Rp 249.000`) for all prices.
  - **Do** maintain a standard `44px` height for all primary buttons and form inputs to ensure comfortable touch and click targets.
  - **Do** use `Lucide Icons` consistently at 1.75px stroke weight across all navigation, actions, and status indicators.
  - **Don't** use color gradients, heavy drop shadows, glassmorphism/backdrop-blur, oversized display typography, or decorative badges.

## Colors

BuyBuy uses a high-clarity light theme anchored on pure white (`#FFFFFF`) and deep slate text (`#0F172A`), with Sky Blue (`#0EA5E9`) as the signature brand color and `#0369A1` (`primary-dark`) for high-contrast interactive fills with white text.

- **Primary (`#0EA5E9`):** Brand identity, active focus rings, and key highlights. Paired with dark slate (`#0F172A`) when used as a solid surface, or use `primary-dark` (`#0369A1`) for solid buttons with white text.
- **Primary Hover (`#0284C7`) & Primary Dark (`#0369A1`):** Interactive hover states and high-contrast primary actions.
- **Primary Surface (`#F0F9FF`) & Primary Light (`#BAE6FD`):** Tinted containers for active navigation items, promo callouts, and subtle highlights.
- **Neutrals:** Pure `#FFFFFF` background, `#F8FAFC` subtle surface container, `#0F172A` primary text, `#64748B` secondary text, and `#E2E8F0` hairline borders.
- **Semantic Status:** Strictly reserved for system feedback—Success (`#16A34A`), Warning (`#D97706`), and Error (`#DC2626`).

```yaml
colors:
  primary: "#0EA5E9"
  on-primary: "#0F172A"
  primary-hover: "#0284C7"
  primary-dark: "#0369A1"
  on-primary-dark: "#FFFFFF"
  accent: "#38BDF8"
  primary-light: "#BAE6FD"
  primary-surface: "#F0F9FF"
  on-primary-surface: "#0369A1"
  surface: "#FFFFFF"
  on-surface: "#0F172A"
  surface-container: "#F8FAFC"
  on-surface-container: "#0F172A"
  text-secondary: "#64748B"
  border: "#E2E8F0"
  outline: "#CBD5E1"
  success: "#16A34A"
  on-success: "#052E16"
  success-surface: "#F0FDF4"
  on-success-surface: "#15803D"
  warning: "#D97706"
  on-warning: "#451A03"
  warning-surface: "#FFFBEB"
  on-warning-surface: "#B45309"
  error: "#DC2626"
  on-error: "#FFFFFF"
  error-surface: "#FEF2F2"
  on-error-surface: "#B91C1C"
```

## Typography

**Plus Jakarta Sans** is used across all headlines, UI labels, and body copy for its geometric clarity and crisp legibility at small sizes. **Geist Mono** is used sparingly for SKUs, order IDs, payment reference codes, and OTP inputs. All prices and dashboard metrics use `tabular-nums`.

Icons: Lucide Icons

```yaml
typography:
  display-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-md-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
  label-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Geist Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

BuyBuy uses a **4px base spacing unit** across all components and page layouts:
- **Customer Storefront:** Centered container (`max-w-[1280px]`) with `24px` horizontal padding on desktop, `16px` on mobile, and a 12-column responsive CSS Grid (`24px` gutter on desktop, `16px` on tablet/mobile).
- **Seller Center & Admin Console:** Fluid workspace shell with a collapsible `256px` left sidebar (`64px` collapsed), `64px` top header bar, and `24px`–`32px` content padding.
- **Interactive Control Sizing:** Standard buttons, text inputs, and select controls share a uniform `44px` height (`h-11`).

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  2xl: 32px
  section: 48px
```

## Elevation & Depth

BuyBuy uses a **Low-Contrast Outline** strategy rather than heavy shadows:
- Cards, tables, and panels sit on `#FFFFFF` or `#F8FAFC` surfaces separated by crisp `1px solid #E2E8F0` borders.
- Interactive product cards may use a subtle `hover:border-primary` or minimal hairline shadow (`0 1px 2px rgba(15, 23, 42, 0.04)`) on hover.
- Modals, dropdowns, and popovers use a restrained `0 4px 16px rgba(15, 23, 42, 0.08)` shadow paired with a `1px solid #E2E8F0` border.

## Shapes

Corners are clean and approachable, staying strictly within the **8px–12px** primary radius range:
- **8px (`DEFAULT`):** Buttons, form inputs, select boxes, table containers, and badges/tags (or `9999px` for status pills).
- **12px (`md`):** Product cards, KPI metric cards, auth cards, and modal dialogs.
- **4px (`sm`):** Checkboxes and compact inner thumbnails.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, fast, and strictly functional. Only `color`, `background-color`, `border-color`, `opacity`, and `transform` are animated. All animations respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Clear, helpful, and direct. No marketing fluff or exclamation-mark overload.
- **Capitalisation:** Sentence case for body copy, helper text, and navigation links; Title Case for product names, page titles, and section headings.
- **Action labels:** Verb-led and specific (`Add to Cart`, `Buy Now`, `Create Shipment`, `Suspend User`, `Save Changes`).
- **Currency & Numbers:** Indonesian Rupiah formatted as `Rp 1.250.000` (dot separator, no decimals). Dates formatted cleanly (e.g., `12 Dec 2026, 14:30`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
