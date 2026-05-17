---
name: Modern Corporate SaaS
colors:
  surface: '#f7f9fb'
  surface-dim: '#d8dadc'
  surface-bright: '#f7f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f2f4f6'
  surface-container: '#eceef0'
  surface-container-high: '#e6e8ea'
  surface-container-highest: '#e0e3e5'
  on-surface: '#191c1e'
  on-surface-variant: '#434655'
  inverse-surface: '#2d3133'
  inverse-on-surface: '#eff1f3'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#505f76'
  on-secondary: '#ffffff'
  secondary-container: '#d0e1fb'
  on-secondary-container: '#54647a'
  tertiary: '#943700'
  on-tertiary: '#ffffff'
  tertiary-container: '#bc4800'
  on-tertiary-container: '#ffede6'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#d3e4fe'
  secondary-fixed-dim: '#b7c8e1'
  on-secondary-fixed: '#0b1c30'
  on-secondary-fixed-variant: '#38485d'
  tertiary-fixed: '#ffdbcd'
  tertiary-fixed-dim: '#ffb596'
  on-tertiary-fixed: '#360f00'
  on-tertiary-fixed-variant: '#7d2d00'
  background: '#f7f9fb'
  on-background: '#191c1e'
  surface-variant: '#e0e3e5'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  headline-sm:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.2'
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 40px
  xl: 64px
  sidebar-width: 280px
  gutter: 24px
  container-max: 1440px
---

## Brand & Style

The design system is engineered for a high-stakes ticketing management environment where clarity, speed of cognition, and professional reliability are paramount. The aesthetic follows a **Corporate Minimalist** philosophy—stripping away decorative elements to focus on data density and actionable insights without overwhelming the user.

The target audience consists of IT professionals, support managers, and enterprise administrators who require a tool that feels like a precision instrument. The UI evokes a sense of "Calm Authority" through generous whitespace, a restricted but purposeful color palette, and a rigid adherence to a systematic grid. By prioritizing high-end SaaS conventions, the system balances the density of a data-heavy platform with the breathability of a modern consumer app.

## Colors

The palette is anchored by a professional **Digital Blue** (#2563EB), chosen for its association with trust and enterprise stability. This primary color is used sparingly for key actions and active states to maintain visual focus.

Semantic status colors are high-chroma but balanced against the neutral background to ensure they grab attention without causing "alert fatigue." 
- **Success Green:** Reserved for "Resolved" or "Completed" ticket statuses.
- **Warning Orange:** Indicates "In-Progress" or "Pending" items.
- **Danger Red:** Highlights "High Priority," "Overdue," or "Blocked" tickets.

The neutral scale utilizes cool grays to define UI boundaries. Surfaces use `#FFFFFF` for primary content areas and `#F8FAFC` for background canvas layers to create subtle tonal separation between the navigation and the workspace.

## Typography

This design system utilizes **Inter** exclusively to leverage its exceptional legibility in UI environments. The typographic scale is built on a modular rhythm, prioritizing contrast between headings and body text to facilitate rapid scanning.

- **Headlines:** Use a Semi-Bold (600) weight with slight negative letter-spacing to create a tight, professional look for page titles and section headers.
- **Body Text:** Standardized at 16px for optimal readability. 14px is utilized for secondary metadata and sidebar items.
- **Labels:** Small labels (12px) use Bold (600) weight and uppercase transformation for status badges and table headers to distinguish them from interactive text.

## Layout & Spacing

The system employs a **Fluid-to-Fixed Grid** model. The main content area sits within a 12-column grid with a 24px gutter, while the primary navigation sidebar remains at a fixed 280px width to ensure tool accessibility at all times.

- **Desktop:** 12 columns, 40px outer margins.
- **Tablet:** 8 columns, 24px outer margins.
- **Mobile:** 4 columns, 16px outer margins, sidebar collapses into a bottom sheet or hamburger menu.

Spacing is strictly 8px-based. Use `md` (24px) for padding within cards and containers, and `lg` (40px) for vertical separation between major page sections.

## Elevation & Depth

To maintain a minimalist aesthetic, depth is communicated through **Tonal Layering** supplemented by **Ambient Shadows**.

1.  **Level 0 (Canvas):** The base background layer (#F8FAFC).
2.  **Level 1 (Cards/Tables):** White surfaces (#FFFFFF) with a 1px border (#E2E8F0) and a very soft, diffused shadow (0px 1px 3px rgba(0,0,0,0.05)).
3.  **Level 2 (Dropdowns/Modals):** Elevated surfaces with a more pronounced shadow (0px 10px 15px -3px rgba(0,0,0,0.1)) to indicate temporary interaction.

Avoid heavy drop shadows. The goal is to make elements look like they are sitting just above the surface, not floating far away from it.

## Shapes

The design system uses a **Soft (0.25rem / 4px)** corner radius for its standard components. This creates a precise, systematic appearance that feels more professional than fully rounded "bubble" styles while still appearing modern and refined.

- **Small Components:** Checkboxes and small badges use a 2px radius.
- **Standard Components:** Buttons, Input fields, and Cards use the 4px (`rounded`) radius.
- **Large Components:** Modals and large containers use 8px (`rounded-lg`).

## Components

### Buttons
Primary buttons use the Primary Blue with white text. Secondary buttons use a light gray ghost style or an outline. Use the `label-md` typographic style for button labels to ensure they are distinct from body text.

### Data Tables
Tables are the heart of the platform. Use a minimalist style with no vertical borders and 1px horizontal dividers (#F1F5F9). Headers should be in `label-sm` (uppercase) with a subtle gray background tint.

### Cards
Cards are the primary container for ticket details. They must feature 24px internal padding (`spacing.md`) and use the Level 1 Elevation (1px border + soft shadow).

### Input Fields
Fields should have a 1px neutral border that transitions to the Primary Blue on focus. Labels sit above the field in `label-md` weight.

### Sidebar Navigation
A clean, neutral sidebar using `body-sm` for navigation links. Active states should be indicated by a subtle blue vertical bar on the left edge and a very light blue background tint on the item.

### Charts & Visuals
Maintain a "Modern Chart" style: use thin stroke widths for line charts, no grid lines (or very faint ones), and utilize the semantic palette for data series. Use rounded ends for bar charts to match the shape language.