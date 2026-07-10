---
name: Kinetic Play Pro
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#434655'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#9d4300'
  on-secondary: '#ffffff'
  secondary-container: '#fd761a'
  on-secondary-container: '#5c2400'
  tertiary: '#735c00'
  on-tertiary: '#ffffff'
  tertiary-container: '#cea700'
  on-tertiary-container: '#4e3d00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#ffdbca'
  secondary-fixed-dim: '#ffb690'
  on-secondary-fixed: '#341100'
  on-secondary-fixed-variant: '#783200'
  tertiary-fixed: '#ffe083'
  tertiary-fixed-dim: '#eec200'
  on-tertiary-fixed: '#231b00'
  on-tertiary-fixed-variant: '#574500'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
  surface-ice: '#F8FAFC'
  play-blue-dark: '#1E40AF'
  success-green: '#22C55E'
  safety-red: '#EF4444'
typography:
  display-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '800'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: '1.3'
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 24px
    fontWeight: '700'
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
    lineHeight: '1.6'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  section-gap-lg: 120px
  section-gap-sm: 64px
---

## Brand & Style

This design system balances the high-energy joy of indoor play with the rigorous reliability required for B2B global trade. The brand personality is "The Professional Playground"—approachable and imaginative, yet operationally excellent.

The visual style is **Corporate Modern with a Playful Edge**. It utilizes generous whitespace to signal premium quality, while injecting "pops" of vibrant color and organic shapes to reflect the product's nature. The experience is defined by high-end motion: smooth GSAP-inspired transitions, magnetic hover states on key CTAs, and subtle parallax effects that give product galleries a sense of physical depth. The result is a UI that feels both technically sophisticated and emotionally resonant with the joy of play.

## Colors

The palette is anchored by a trustworthy **Primary Blue**, ensuring the B2B foundation remains solid. We introduce **Secondary Orange** and **Tertiary Yellow** as high-energy accents used specifically for interactive elements and highlights, mimicking the primary-color palettes found in playground equipment.

- **Primary:** Professional trust and global logistics. Use for navigation, primary buttons, and iconography.
- **Secondary/Tertiary:** Energy and action. Use for "Get a Quote" buttons and feature highlights.
- **Neutrals:** Soft grays and clean whites prevent the interface from feeling "childish," maintaining a sophisticated B2B canvas.
- **Surface Tones:** Use "Surface Ice" for subtle section backgrounds to break up long scrolling pages without losing the clean aesthetic.

## Typography

The typography strategy uses a "High-Low" pairing. **Plus Jakarta Sans** provides a modern, slightly rounded geometric feel for headlines, evoking friendliness without sacrificing authority. **Inter** is used for body copy to ensure maximum legibility for technical specifications and contractual information.

Headlines should use tight letter spacing and heavy weights to create a "bold" presence. For mobile devices, display sizes scale down significantly to ensure headings do not break awkwardly, maintaining a clean reading vertical. Labels and buttons should use medium or semi-bold weights for clear scannability in dense B2B catalogs.

## Layout & Spacing

The design system follows a **Fluid Grid** model with high-impact margins. While the content is constrained to a 1280px container on desktop to maintain readability, background elements and parallax layers should extend to the edge of the viewport.

A mobile-first approach is mandatory. On mobile, we use a single-column layout with 16px margins. As we scale to desktop, we shift to a 12-column grid. Spacing between major sections is intentionally large (120px) to allow the "GSAP-style" scroll reveals to breathe, ensuring each playground category or product feature feels like a distinct "event" during the user journey.

## Elevation & Depth

To reflect the physical, 3D nature of playground equipment, this design system uses **Ambient Shadows** and **Tonal Layers**. 

Depth is used to guide the eye:
- **Level 1 (Base):** White or Light Gray surface.
- **Level 2 (Cards):** Low-opacity, large-radius shadows (0px 10px 30px rgba(0,0,0,0.05)) to make product cards feel like they are floating slightly above the floor.
- **Level 3 (Interactive):** When hovered, elements should lift higher (magnetic effect) with a slightly more pronounced shadow.
- **Glassmorphism:** Use semi-transparent white backgrounds with backdrop-blur (20px) for navigation bars and floating quote-request widgets to maintain context of the vibrant imagery behind them.

## Shapes

The shape language is consistently **Rounded**, mirroring the safety-conscious, soft-edge design of the equipment itself. 

- **Standard Elements:** Buttons, input fields, and small cards use a 0.5rem (8px) radius.
- **Large Components:** Hero images and large product containers use "rounded-xl" (1.5rem / 24px) to create a soft, inviting frame.
- **Feature Elements:** Occasional use of "Pill-shaped" buttons for high-priority CTAs like "Contact Expert" to differentiate them from standard navigation links.

## Components

### Buttons
Primary buttons use the Brand Blue with a 1.2x scale-up and magnetic pull on hover. Secondary buttons for "View Catalog" should be "Ghost" style with a 2px border. All buttons must have a minimum height of 48px for mobile tap targets.

### Product Cards
Cards feature a large, aspect-ratio-locked image at the top with a subtle 1px border. On hover, the image should slightly zoom (1.05x) while the shadow deepens. Include a small "Safety Certified" badge (label-sm) on all equipment cards.

### Input Fields
B2B lead generation forms must be clean and spacious. Use 16px padding and a light gray background that transitions to a Primary Blue border on focus. Labels sit outside the field for permanent visibility.

### Chips & Tags
Use chips for equipment categories (e.g., "Trampoline Park," "Soft Play"). These use a low-saturation version of the Primary/Secondary colors with dark text to ensure accessibility while adding visual variety.

### Lists
Technical specifications should be presented in "icon-lists"—using soft-colored circular backgrounds behind functional icons to make data-heavy sections feel less daunting.