---
name: Hydro-Industrial Premium
colors:
  surface: '#0c1324'
  surface-dim: '#0c1324'
  surface-bright: '#33394c'
  surface-container-lowest: '#070d1f'
  surface-container-low: '#151b2d'
  surface-container: '#191f31'
  surface-container-high: '#23293c'
  surface-container-highest: '#2e3447'
  on-surface: '#dce1fb'
  on-surface-variant: '#c3c6d7'
  inverse-surface: '#dce1fb'
  inverse-on-surface: '#2a3043'
  outline: '#8d90a0'
  outline-variant: '#434655'
  surface-tint: '#b4c5ff'
  primary: '#b4c5ff'
  on-primary: '#002a78'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#0053db'
  secondary: '#4edea3'
  on-secondary: '#003824'
  secondary-container: '#00a572'
  on-secondary-container: '#00311f'
  tertiary: '#c0c1ff'
  on-tertiary: '#1000a9'
  tertiary-container: '#585be6'
  on-tertiary-container: '#f1eeff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#e1e0ff'
  tertiary-fixed-dim: '#c0c1ff'
  on-tertiary-fixed: '#07006c'
  on-tertiary-fixed-variant: '#2f2ebe'
  background: '#0c1324'
  on-background: '#dce1fb'
  surface-variant: '#2e3447'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-caps:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  numeric-data:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  container-max: 1440px
  gutter: 24px
---

## Brand & Style

This design system is tailored for a high-stakes B2B SaaS environment managing critical water infrastructure. The aesthetic is **Corporate Modern** with a lean toward **Minimalism**, emphasizing data clarity and operational confidence. 

The target audience consists of utility directors and logistics managers who require high-density information without cognitive fatigue. The UI evokes a sense of "quiet authority"—it is deep, focused, and precise. By utilizing a dark-mode-first approach with high-tech accents, the system feels like a modern command center. The primary emotional response should be one of control and reliability.

## Colors

The palette is anchored in deep slate tones to provide a low-glare environment suitable for long-term monitoring. 

- **Primary Accent**: A transition from `Blue 600` to `Blue 500` is used for primary actions and active states, symbolizing flow and connectivity.
- **Success/Revenue**: `Emerald 500` is reserved specifically for positive financial metrics and healthy system statuses.
- **Background Hierarchy**: The main canvas uses `Slate 950`, while interactive surfaces like cards and sidebars use `Slate 900` to create a subtle sense of elevation through color alone.
- **Borders**: All structural boundaries use `Slate 800` to maintain a high-tech, wireframe-like precision without harsh contrast.

## Typography

The typography system utilizes **Inter** for its exceptional legibility in data-heavy interfaces. It provides a clean, neutral backbone that doesn't distract from critical metrics. 

For technical data points, sensor readings, and ID tags, **JetBrains Mono** is introduced as a secondary font. This monospaced addition reinforces the "high-tech" SaaS identity and ensures that columns of numbers align perfectly in tables and dashboards. 

Use `label-caps` for table headers and small metadata categories to differentiate them clearly from user-generated content. Use `numeric-data` for all live flow rates and financial figures.

## Layout & Spacing

This design system uses a **Fluid Grid** model with a heavy emphasis on whitespace to prevent information density from becoming overwhelming. 

- **Desktop (1280px+):** 12-column grid with 24px gutters. Sidebars are fixed at 280px.
- **Tablet (768px - 1279px):** 8-column grid with 16px gutters.
- **Mobile (<767px):** 4-column grid with 16px gutters and 16px side margins.

Horizontal spacing between related metrics should be tight (`sm`), while vertical spacing between distinct logical modules should be generous (`lg` or `xl`) to create clear visual "islands" of data.

## Elevation & Depth

Hierarchy is established using **Tonal Layers** and **Low-Contrast Outlines**. In this dark environment, traditional shadows are replaced by subtle border highlights.

1.  **Level 0 (Base)**: `Slate 950`. This is the floor of the application.
2.  **Level 1 (Surfaces)**: `Slate 900`. Used for cards, navigation bars, and modals. Each surface is wrapped in a 1px border of `Slate 800`.
3.  **Level 2 (Interactive)**: Hover states on cards should use a slightly lighter border (`Slate 700`) rather than a shadow, maintaining a flat, technical aesthetic.
4.  **Overlays**: Modals and dropdowns use a semi-transparent `Slate 900` with a 20px backdrop blur to maintain context of the data beneath.

## Shapes

The shape language is refined and approachable. We utilize a **Rounded-xl (1.5rem / 24px)** corner radius for primary layout containers and cards to soften the industrial nature of the data. 

- **Small Elements**: Buttons, input fields, and tags use `rounded-lg` (16px) to maintain consistency with the larger containers.
- **Icon Enclosures**: Circular or `rounded-md` (8px) for Lucide icons within buttons.
- **Visual Rhythm**: Avoid sharp 90-degree angles entirely to differentiate the product from legacy, "clunky" enterprise software.

## Components

- **Buttons**: Primary buttons feature a subtle gradient from `Blue 600` to `Blue 500`. Text is white for maximum contrast. Secondary buttons are outlined with `Slate 800` and use `Slate 200` text.
- **Cards**: Background `Slate 900`, 1px border `Slate 800`, padding `md` (24px). Titles should always be `body-md` in `Slate 200`.
- **Input Fields**: Dark backgrounds (`Slate 950`) with a 1px border. Focus state is a `Blue 500` ring.
- **Chips/Status**: For revenue and success, use a ghost-style chip: `Emerald 500` text on an `Emerald 500/10%` opacity background.
- **Lists**: Data rows use a subtle separator line (`Slate 800`). On hover, the entire row background shifts to `Slate 800/50%`.
- **Icons**: Use Lucide icons with a 1.5px stroke weight. Primary icons in navigation use `Slate 400`, switching to `Blue 500` when active.
- **Dashboards**: Incorporate "Sparklines" (miniature area charts) using the Primary Blue for flow trends and Emerald for revenue trends.