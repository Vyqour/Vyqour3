# VYQOUR Design System

> Wear Your Identity.  
> A dark, editorial, interactive fashion-commerce experience built around personal expression and immersive product storytelling.

This document is the source of truth for visual and interaction decisions across the VYQOUR storefront. It is an original VYQOUR system informed by common luxury-fashion, sportswear and cinematic-commerce patterns. It must not reproduce another brand's identity, assets, copy or proprietary layouts.

## 1. Brand direction

VYQOUR should feel:
- **Expressive:** fashion and identity are the focus.
- **Premium:** confident typography, deliberate spacing and restrained surfaces.
- **Cinematic:** product imagery and 3D scenes create memorable moments.
- **Modern:** responsive, fast, accessible and easy to shop.

The experience should balance two modes:
1. **Editorial mode:** immersive hero sections, campaign storytelling, motion and 3D product presentation.
2. **Commerce mode:** clear product information, predictable navigation, usable filters, variant selection and frictionless checkout.

Immersion must never make shopping controls difficult to find or use.

## 2. Core visual tokens

### Color palette

| Token | Value | Usage |
| --- | --- | --- |
| `color.canvas` | `#0B0B0B` | Main dark page background |
| `color.surface` | `#141414` | Cards, panels and elevated sections |
| `color.surface-raised` | `#1C1C1F` | Menus, drawers and layered surfaces |
| `color.primary` | `#5B21B6` | VYQOUR signature purple, primary brand actions |
| `color.secondary` | `#2563EB` | Secondary interactive accent, used sparingly |
| `color.text` | `#F5F5F5` | Primary text on dark surfaces |
| `color.text-muted` | `#A1A1AA` | Secondary text and metadata |
| `color.border` | `#2A2A2E` | Subtle dividers and outlines |
| `color.success` | `#22C55E` | Successful states |
| `color.warning` | `#F59E0B` | Warnings |
| `color.error` | `#EF4444` | Errors and destructive states |

Rules:
- Keep the base interface predominantly near-black and neutral.
- Use VYQOUR purple for brand emphasis and primary actions, not as a blanket background on every section.
- Blue is a secondary accent. Do not compete with purple in the same component.
- Gradients are allowed for atmospheric lighting, selected hero treatments and 3D environments. Avoid decorative gradients behind ordinary text or product grids.
- Maintain readable contrast. Never communicate status by color alone.

### Typography

Use the existing project font assets if present. Otherwise use a high-quality sans-serif stack such as `Inter, Arial, sans-serif`. Do not introduce paid or unlicensed font files.

| Role | Desktop | Mobile | Weight | Line height |
| --- | ---: | ---: | ---: | ---: |
| Display XL | clamp(3.5rem, 8vw, 7rem) | clamp(2.8rem, 13vw, 4rem) | 600–700 | 0.95–1.05 |
| Display L | clamp(2.8rem, 5vw, 5rem) | clamp(2.3rem, 10vw, 3.2rem) | 600–700 | 1.0 |
| Heading 1 | 2.5rem | 2rem | 600 | 1.1 |
| Heading 2 | 2rem | 1.6rem | 600 | 1.2 |
| Heading 3 | 1.25rem | 1.125rem | 500–600 | 1.3 |
| Body | 1rem | 0.9375rem | 400 | 1.5–1.65 |
| Caption | 0.8125rem | 0.75rem | 400–500 | 1.4 |
| Eyebrow | 0.6875–0.75rem | 0.6875rem | 600 | 1.3 |

Typography principles:
- Use large display typography for campaign statements, not every section heading.
- Prefer sentence case for readable product information. Uppercase is reserved for short labels and deliberate editorial moments.
- Avoid excessive letter spacing in body copy.
- Keep long-form text measures comfortable, approximately 60–75 characters per line.

## 3. Layout and spacing

Use a consistent 4px base scale:

| Token | Value |
| --- | ---: |
| `space.1` | 4px |
| `space.2` | 8px |
| `space.3` | 12px |
| `space.4` | 16px |
| `space.6` | 24px |
| `space.8` | 32px |
| `space.12` | 48px |
| `space.16` | 64px |
| `space.20` | 80px |
| `space.24` | 96px |

- Use a centered responsive content container with a maximum width around 1440px.
- Desktop page gutters: 40–64px; tablet: 24–32px; mobile: 16–20px.
- Separate major editorial sections with generous vertical rhythm.
- Product listing pages prioritize scanability and consistent card alignment.
- Do not use horizontal overflow for primary page content. Intentional carousels must have clear controls and touch support.

## 4. Shape, borders and elevation

| Element | Guidance |
| --- | --- |
| Small controls | 6–8px radius |
| Cards and panels | 10–16px radius |
| Primary CTA | Pill or 8–12px radius, chosen consistently within a section |
| Product imagery | Usually square or portrait, without unnecessary card framing |
| Dividers | 1px `color.border` |
| Shadows | Restrained, soft and used only to clarify layered surfaces |

Avoid mixing many unrelated corner radii. Use borders and surface contrast before adding shadows.

## 5. Component standards

### Navigation
- Keep the VYQOUR wordmark clearly visible.
- Provide predictable access to Shop, collections, search, account and cart.
- On mobile, use a compact menu with large, accessible touch targets.
- Sticky navigation must not cover focused content or anchor destinations.

### Buttons
- Primary: purple fill with high-contrast text.
- Secondary: neutral surface or transparent fill with a visible border.
- Tertiary: text button for low-emphasis actions.
- Include hover, focus-visible, active, disabled and loading states.
- Button labels should describe the action: for example, “Add to bag”, not “Continue” when the action is known.

### Product cards
- Product image is the primary visual.
- Show product name, price and relevant variant/availability information clearly.
- Keep image ratios consistent within a grid.
- Provide a clear hover/focus treatment without hiding essential details.
- Do not make hover the only way to reveal product actions.

### Product detail
- Prioritize gallery, product title, price, color/size selection, availability and add-to-bag.
- Keep purchase controls visible and usable on small screens.
- Variant selection must have clear selected, unavailable and error states.
- 3D presentation is an enhancement, not a replacement for product details or accessible images.

### Drawers, dialogs and forms
- Use clear headings, close controls and keyboard focus management.
- Preserve form values when validation fails.
- Explain errors next to the relevant field.
- Ensure overlays do not trap users or block browser navigation unexpectedly.

## 6. Motion and interaction

Motion should communicate hierarchy, feedback or spatial continuity.

- Use short transitions for controls, generally 150–250ms.
- Use 250–500ms for section and panel transitions where appropriate.
- Prefer transform and opacity animations over layout-triggering properties.
- Avoid constant motion that competes with product content.
- Respect `prefers-reduced-motion`; provide a calm experience with nonessential motion disabled.
- Every interaction must work with touch, mouse and keyboard where applicable.

## 7. 3D and WebGL experience

3D is a signature VYQOUR capability, but reliability comes before visual effects.

### Visual direction
- Use a dark studio environment with controlled purple/blue lighting.
- Keep the product silhouette and material readable against the background.
- Use restrained particles, rings and atmospheric effects. Decorative elements must not obscure the product.
- Product proportions, textures and colorways must remain faithful to the actual product.

### Interaction
- Support touch drag and pointer drag with intuitive rotation.
- Avoid accidental page scrolling while interacting with a dedicated 3D canvas, but preserve normal page scrolling outside it.
- Provide a reset or clear way to return to the default view when complex controls are available.
- Do not require users to interact with 3D to access product information or purchase controls.

### Reliability and performance
- Handle WebGL context loss and restoration gracefully.
- Provide a useful fallback image or static product presentation when WebGL is unavailable.
- Avoid repeatedly mounting and unmounting the canvas during ordinary UI state changes.
- Dispose of geometries, materials, textures, render targets and event listeners when resources are no longer used.
- Pause or reduce rendering when the canvas is off-screen or the tab is hidden.
- Use adaptive device pixel ratio and quality settings for lower-powered mobile devices.
- Lazy-load 3D assets and keep initial page content useful while assets load.
- Prevent layout shifts by reserving the canvas container's dimensions.
- Verify on real mobile devices as well as desktop browsers. A visible canvas element alone does not prove successful WebGL rendering.

## 8. Responsive behavior

Design mobile-first and verify at these practical widths:
- Small mobile: 320–374px
- Mobile: 375–599px
- Large mobile / small tablet: 600–767px
- Tablet: 768–1023px
- Desktop: 1024–1439px
- Wide: 1440px and above

Rules:
- No clipped headings, controls or product details.
- Product grids may move from four columns to three, two and one based on available width.
- Navigation must collapse without hiding essential shopping actions.
- 3D canvases must use mobile-appropriate dimensions and rendering quality.
- Touch targets should generally be at least 44×44px.
- Test portrait and landscape layouts where 3D interaction is important.

## 9. Accessibility

- Use semantic HTML and a logical heading hierarchy.
- All interactive controls must be keyboard accessible and have visible focus states.
- Provide accessible names for icon-only controls.
- Supply meaningful alt text for informative product images; use empty alt text for decorative images.
- Maintain WCAG AA contrast for normal text and controls.
- Do not rely on color, animation or 3D alone to communicate information.
- Respect reduced-motion preferences.
- Ensure dialogs, menus and drawers manage focus correctly.

## 10. Engineering rules

- Follow the existing Next.js app structure and established component conventions.
- Reuse existing dependencies before adding new packages.
- Do not add a dependency solely to recreate a small existing utility.
- Keep server and client component boundaries intentional.
- Avoid changing API, database, authentication, checkout or payment behavior during visual-only work.
- Keep design tokens centralized and avoid duplicating raw color values across components.
- Build reusable components only where there is a real repeated pattern.
- Keep product data and business logic separate from presentation.
- Do not replace a working feature with a visual mockup.

## 11. Definition of done

A visual or interaction change is complete only when:
1. The intended design is implemented in the correct route and component.
2. Desktop and mobile layouts have been checked.
3. Keyboard and touch interactions work.
4. Loading, empty, error and disabled states are considered.
5. No existing shopping or account flow has regressed.
6. Build, lint and relevant tests pass where available.
7. 3D changes are checked in a real browser; WebGL availability, context-loss behavior and fallback behavior are not assumed from static code review.
8. Any unverified checks are explicitly reported as unverified.

---

**Design principle:** VYQOUR should feel immersive when users explore, and effortless when they shop.
