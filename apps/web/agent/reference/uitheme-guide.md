# UI Theme Builder

## Purpose

Build and maintain a reusable website UI theme using:

- Tailwind CSS v4
- CSS custom properties
- Semantic design tokens
- Reusable UI components
- Responsive design
- Accessible UI

The theme must be systematic and reusable.

---

# Core Principle

Never design individual components in isolation.

Always follow:

Design Direction
→ Design Tokens
→ Foundation
→ Elements
→ Components
→ Sections
→ Pages

The design system is the source of truth.

---

# Required Design Systems

Every project must define:

1. Color System
2. Typography System
3. Spacing System
4. Layout System
5. Border System
6. Radius System
7. Shadow/Elevation System
8. Icon System
9. Forms System
10. Image & Media System
11. Responsive System
12. Accessibility System

---

# Implementation Rules

Use Tailwind CSS v4, Follow Tailwind Docs-> https://tailwindcss.com/docs/installation/using-vite

Use CSS variables for semantic design tokens.

Do not hardcode design values inside components when a token exists.

Bad:

bg-[#121212]
text-[#ffffff]
rounded-[13px]
gap-[27px]

Good:

bg-background
text-foreground
rounded-md
gap-6

---

# Token Architecture

Use three layers:

1. Primitive tokens
2. Semantic tokens
3. Component tokens

Example:

Primitive:

--blue-500
--gray-100
--gray-900

Semantic:

--color-primary
--color-background
--color-foreground
--color-border

Component:

--button-primary-background
--button-primary-foreground

Components should primarily consume semantic tokens.

---

# Build Order

Always implement in this order:

1. Design direction
2. Colors
3. Typography
4. Spacing
5. Layout
6. Borders
7. Radius
8. Shadows
9. Icons
10. Forms
11. Media
12. Responsive rules
13. Elements
14. Components
15. Sections
16. Pages

Do not skip foundation work.

---

# Color System

Define:

Brand:

- primary
- primary-hover
- primary-active
- secondary
- accent

Neutral:

- background
- surface
- surface-secondary
- foreground
- foreground-secondary
- muted
- border
- divider

Semantic:

- success
- warning
- error
- info

Each semantic color must support appropriate contrast.

---

# Typography

Define:

Font families:

- sans
- serif
- mono

Typography scale:

- display
- h1
- h2
- h3
- h4
- h5
- h6
- body-lg
- body-md
- body-sm
- label
- caption

Each typography token must define:

- font-family
- font-size
- font-weight
- line-height
- letter-spacing

Typography must have responsive behavior.

---

# Spacing

Use a consistent spacing scale.

Example:

4
8
12
16
20
24
32
40
48
64
80
96
128

Use spacing tokens for:

- section padding
- component padding
- grid gaps
- card gaps
- form gaps
- text spacing

Do not create arbitrary spacing values.

---

# Layout

Define:

- container
- max-width
- page padding
- section spacing
- grid
- flex layouts
- column counts
- gutters

Default grid:

Desktop: 12 columns
Tablet: 8 columns
Mobile: 4 columns

---

# Border & Radius

Define:

Borders:

- none
- subtle
- default
- strong

Radius:

- none
- sm
- md
- lg
- xl
- 2xl
- full

Components must use the predefined radius system.

---

# Shadow / Elevation

Define:

- none
- xs
- sm
- md
- lg
- xl

Use elevation consistently for:

- cards
- dropdowns
- dialogs
- navigation
- floating UI
- tooltips

---

# Icon System

Use one consistent icon library.

Define:

- icon-xs
- icon-sm
- icon-md
- icon-lg
- icon-xl

Never mix unrelated icon styles.

Icons must inherit semantic color unless explicitly required.

---

# Forms

Build a consistent form system.

Required:

- label
- input
- textarea
- select
- checkbox
- radio
- switch
- file upload
- search
- validation
- help text
- error message

Every form control must support:

- default
- hover
- focus
- filled
- disabled
- readonly
- error
- success

---

# Image & Media

Define:

Aspect ratios:

- 1:1
- 4:3
- 3:2
- 16:9
- 21:9

Define:

- object-fit
- object-position
- border radius
- responsive behavior
- image loading
- crop behavior

Media must behave consistently across breakpoints.

---

# Responsive System

Mobile-first by default.

Define behavior for:

- mobile
- tablet
- laptop
- desktop
- wide desktop

For every component determine:

- layout changes
- typography changes
- spacing changes
- stacking behavior
- visibility
- navigation behavior
- image ratio
- interaction behavior

Do not simply shrink desktop layouts.

---

# Accessibility

Every component must consider:

- keyboard navigation
- focus state
- color contrast
- touch target size
- semantic HTML
- aria labels
- form errors
- reduced motion

Never remove focus indicators without replacing them with an accessible alternative.

---

# Component Rules

Before creating a new component:

1. Search existing components.
2. Check whether an existing component can be reused.
3. Extend the existing component if appropriate.
4. Only create a new component when necessary.

Do not duplicate components.

---

# Component States

Interactive components should support appropriate states:

- default
- hover
- active
- focus
- disabled
- loading
- error
- success

---

# Tailwind Rules

Prefer Tailwind utilities backed by theme tokens.

Do not introduce arbitrary values unless absolutely necessary.

Avoid:

- random hex colors
- random spacing
- random border radius
- random font sizes
- duplicated utility patterns

---

# Output Rules

When creating a new theme:

1. Inspect the existing project.
2. Detect Tailwind CSS version.
3. Confirm Tailwind v4.
4. Inspect existing global CSS.
5. Inspect existing UI components.
6. Create/update design tokens.
7. Create foundation styles.
8. Build reusable elements.
9. Build components.
10. Validate responsive behavior.
11. Validate accessibility.
12. Reuse the system for pages.

---

# Final Validation

Before completing a task verify:

[ ] Colors use semantic tokens
[ ] Typography uses theme tokens
[ ] Spacing follows spacing scale
[ ] Layout follows container/grid system
[ ] Radius follows radius system
[ ] Borders follow border system
[ ] Shadows follow elevation system
[ ] Icons use the defined icon system
[ ] Forms follow form system
[ ] Images follow media rules
[ ] Responsive behavior is defined
[ ] Accessibility is considered
[ ] No unnecessary hardcoded values
[ ] No duplicate components
[ ] Existing components were reused
