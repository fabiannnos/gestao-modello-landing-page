---
name: Gestão Modello
colors:
  surface: '#fbf9f9'
  surface-dim: '#dbdad9'
  surface-bright: '#fbf9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3f3'
  surface-container: '#efeded'
  surface-container-high: '#e9e8e7'
  surface-container-highest: '#e3e2e2'
  on-surface: '#1b1c1c'
  on-surface-variant: '#444748'
  inverse-surface: '#303031'
  inverse-on-surface: '#f2f0f0'
  outline: '#747878'
  outline-variant: '#c4c7c7'
  surface-tint: '#5f5e5e'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#1c1b1b'
  on-primary-container: '#858383'
  inverse-primary: '#c8c6c5'
  secondary: '#775a19'
  on-secondary: '#ffffff'
  secondary-container: '#fed488'
  on-secondary-container: '#785a1a'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#002114'
  on-tertiary-container: '#069669'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c8c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474746'
  secondary-fixed: '#ffdea5'
  secondary-fixed-dim: '#e9c176'
  on-secondary-fixed: '#261900'
  on-secondary-fixed-variant: '#5d4201'
  tertiary-fixed: '#85f8c4'
  tertiary-fixed-dim: '#68dba9'
  on-tertiary-fixed: '#002114'
  on-tertiary-fixed-variant: '#005137'
  background: '#fbf9f9'
  on-background: '#1b1c1c'
  surface-variant: '#e3e2e2'
typography:
  display-lg:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '700'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
  headline-md:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-sm:
    fontFamily: Playfair Display
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
  title-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: '1.5'
    letterSpacing: 0.05em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.6'
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1'
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-desktop: 64px
  margin-tablet: 32px
  margin-mobile: 20px
---

## Brand & Style

The design system is engineered to evoke the atmosphere of a luxury atelier—sophisticated, editorial, and precise. It caters to high-end beauty professionals and salon owners who value aesthetics as much as efficiency. The personality is "Quiet Luxury": it does not shout for attention but commands it through perfect spacing, refined typography, and a deliberate lack of clutter.

The visual style is **Minimalist Editorial**. It prioritizes high-contrast legibility and expansive whitespace to create a sense of breathing room. By eschewing heavy shadows and gradients in favor of structural clarity and hairline borders, the UI feels like a curated digital lookbook. Every element is intentional, reflecting the meticulous nature of the beauty industry.

## Colors

The palette is rooted in a "Soft Bone White" background (`#F8F5F2`), which provides a warmer, more premium feel than pure white. The primary interaction and text color is a "Deep Charcoal" (`#1A1A1A`), ensuring maximum contrast and a timeless aesthetic.

- **Primary:** Deep Charcoal for all core UI scaffolding, text, and primary actions.
- **Secondary (Accent):** A refined Gold/Bronze (`#C5A059`) used exclusively for section titles, decorative accents, and secondary links to signal luxury.
- **Success:** Emerald Green (`#059669`) is used sparingly for confirmation states and success indicators, ensuring functional clarity without disrupting the high-end feel.
- **Neutral:** Mid-tone greys are used for secondary text and subtle dividers to maintain the editorial hierarchy.

## Typography

This design system utilizes a high-contrast typographic pairing. **Playfair Display** provides a sophisticated, editorial serif presence for headings, while **Inter** ensures utilitarian clarity for functional data and body copy.

- **Headlines:** Use Playfair Display for all major page titles and section headers. 
- **Body:** Inter is used for all descriptive text, inputs, and dense data tables.
- **Accents:** Use `label-caps` (Inter in uppercase with increased tracking) for metadata and small section labels to mimic high-fashion magazine layouts.
- **Scale:** On mobile devices, display sizes should scale down by 30% to maintain balance while preserving the serif character.

## Layout & Spacing

The layout philosophy follows a **Fixed-Fluid Hybrid Grid**. Content is contained within a 1280px maximum width to maintain readability on wide monitors, while utilizing a fluid 12-column grid within that container.

- **Rhythm:** An 8px base unit drives all spacing decisions.
- **Negative Space:** Use generous margins (64px+) between major sections to prevent the UI from feeling "crowded"—a hallmark of budget SaaS.
- **Adaptive Rules:** On mobile, columns collapse to a single stack, and horizontal margins reduce to 20px. Gutters remain consistent at 24px to ensure touch targets for adjacent cards remain distinct.

## Elevation & Depth

To maintain the "Minimalist Editorial" feel, this design system avoids heavy drop shadows. Depth is communicated through **Tonal Layering** and **Hairline Outlines**.

- **Surface Levels:** The base layer is `#F8F5F2`. Secondary containers (like cards or sidebars) can use a pure `#FFFFFF` surface to create a subtle lift.
- **Outlines:** Use 1px solid borders in a low-opacity charcoal (`rgba(26, 26, 26, 0.1)`) for card boundaries and input fields.
- **Interactive Depth:** Only the most critical floating elements (e.g., Modals) may use a very soft, highly diffused shadow: `0px 20px 40px rgba(0, 0, 0, 0.04)`.

## Shapes

The shape language is disciplined and professional. Rounded corners are kept subtle (4px to 8px) to provide a modern feel without becoming "bubbly" or overly casual.

- **Components:** Standard buttons and input fields use a 4px (`0.25rem`) radius.
- **Containers:** Larger cards and modals use a 8px (`0.5rem`) radius.
- **Media:** Photography and imagery should strictly follow the 4px radius to maintain a crisp, structured appearance.

## Components

### Buttons
- **Primary:** Solid `#1A1A1A` background with white text. 4px border radius. No shadow.
- **Secondary:** Transparent background with a 1px `#1A1A1A` border.
- **Tertiary:** Text-only in `#C5A059` (Gold), uppercase, with high letter spacing.

### Input Fields
- Understated design: A 1px bottom border in charcoal, or a full 1px light grey outline. 
- Focus state: The border darkens to solid `#1A1A1A`. 
- Labels: Always positioned above the field in `label-caps` style.

### Cards & Lists
- Cards should have no background fill (transparent) or a pure white fill, with a subtle 1px border.
- Lists should use ample vertical padding (16px+) to emphasize the luxury of space.

### Interaction Elements
- **Chips:** Small, pill-shaped labels with a very light charcoal tint (`rgba(26, 26, 26, 0.05)`) and 12px Inter text.
- **Checkboxes:** Square with sharp corners (2px radius) to align with the architectural feel of the system.

### Specialty Components
- **Booking Calendar:** Use high-contrast dividers and the Gold accent color to highlight the "Current Day" or "Selected Slot."
- **Service Tags:** Use the Gold color for premium services and Emerald Green for "Available Now" indicators.