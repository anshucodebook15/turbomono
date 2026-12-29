# Create Base CSS Design Rules

You are responsible for creating the **Base CSS Foundation** for a reusable website design system.

The project uses:

- Tailwind CSS v4
- Modern CSS
- CSS custom properties
- Component-based UI
- Responsive design
- Accessibility-first principles

Do **NOT** start creating the complete design system yet.

Do **NOT** create buttons, cards, forms, navigation, sections, or page styles.

Your only responsibility in this task is to establish a clean, predictable, reusable **Base CSS / Global CSS foundation**.

---



# 1. Create a Base CSS Layer

The Base CSS layer must establish browser normalization and safe defaults.

It should NOT contain visual design decisions that belong to the future design-token system.

Use this hierarchy:

```text
Base CSS
    ↓
Browser normalization
    ↓
HTML element defaults
    ↓
Form normalization
    ↓
Media normalization
    ↓
Accessibility defaults
```

---

# 3. Box Sizing

Always establish predictable box sizing:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}
```

This must be part of the base layer.

---

# 4. HTML / Document

Define safe document-level defaults.

Requirements:

- minimum supported viewport width: 320px
- prevent unwanted text-size adjustment on mobile
- establish predictable document behavior
- do not force smooth scrolling if the application uses Lenis, GSAP, or another custom scrolling system

Example direction:

```css
html {
  min-width: 320px;
  -webkit-text-size-adjust: 100%;
}
```

Do not add unnecessary global styles.

---

# 5. Body

Normalize the body.

Requirements:

- remove default margin
- minimum height of 100vh
- minimum width of 320px
- use theme variables for background and foreground
- use the theme font variable
- use the theme typography token
- enable appropriate font smoothing

Example:

```css
body {
  margin: 0;
  min-width: 320px;
  min-height: 100vh;

  background: var(--color-background);
  color: var(--color-foreground);

  font-family: var(--font-sans);
  font-size: var(--text-body-md);
  line-height: var(--leading-body);

  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
```

Do not invent colors or typography values.

If the corresponding tokens do not exist yet, reference them conceptually or create only the minimum required base variables.

Do not create the complete color or typography system in this task.

---

# 6. Typography Reset

Normalize default browser margins.

Apply to:

```text
h1
h2
h3
h4
h5
h6
p
blockquote
figure
```

Remove browser-default margins.

Do NOT define final font sizes for headings.

Do NOT define final heading weights.

Those belong to the Typography System.

Example:

```css
h1,
h2,
h3,
h4,
h5,
h6,
p,
blockquote,
figure {
  margin: 0;
}
```

---

# 7. Links

Create predictable global link behavior.

Default:

```css
a {
  color: inherit;
  text-decoration: none;
}
```

Do not force all links to use the primary brand color.

Do not automatically underline every link.

Content/prose components may add their own link styling later.

---

# 8. Lists

Normalize application-level lists:

```css
ul,
ol {
  margin: 0;
  padding: 0;
  list-style: none;
}
```

Do not remove list semantics from semantic HTML.

Content/prose components can restore:

- bullets
- numbers
- nested lists

when required.

---

# 9. Buttons

Normalize browser button defaults.

Requirements:

- inherit font
- inherit color
- remove default border
- remove default background
- reset default padding
- predictable cursor behavior

Example:

```css
button {
  margin: 0;
  padding: 0;
  border: 0;

  background: transparent;
  color: inherit;

  font: inherit;
}

button:not(:disabled) {
  cursor: pointer;
}

button:disabled {
  cursor: not-allowed;
}
```

Do NOT define:

- primary button colors
- button sizes
- button radius
- button shadows
- button variants

Those belong to the Button component.

---

# 10. Form Controls

Normalize:

```text
input
textarea
select
button
```

All form controls should inherit the application font.

Example:

```css
input,
textarea,
select,
button {
  font: inherit;
}
```

For standard text-based controls:

```css
input,
textarea,
select {
  width: 100%;
  max-width: 100%;
  margin: 0;
}
```

Important:

Do not define fixed input heights globally.

Do not define:

- input colors
- input borders
- input radius
- input shadows
- input variants

Those belong to the Forms System.

---

# 11. Textarea

Provide only safe browser defaults:

```css
textarea {
  resize: vertical;
}
```

Do not define a final height unless the project already has a documented global requirement.

---

# 12. Placeholder

Normalize placeholder opacity:

```css
::placeholder {
  color: var(--color-placeholder);
  opacity: 1;
}
```

Use a semantic variable.

Do not hardcode a placeholder color.

---

# 13. Images

Normalize responsive images:

```css
img {
  display: block;
  max-width: 100%;
  height: auto;
}
```

Also normalize:

```css
picture,
video,
canvas,
svg {
  display: block;
  max-width: 100%;
}
```

Do NOT globally define:

- aspect ratio
- object-fit
- border radius
- object position
- crop behavior

Those belong to the Image & Media System.

---

# 14. SVG

SVG must behave predictably:

```css
svg {
  display: block;
  max-width: 100%;
}
```

Do not globally assign width, height, stroke width, or color.

Icon sizing belongs to the Icon System.

---

# 15. Tables

Normalize tables:

```css
table {
  width: 100%;
  border-collapse: collapse;
  border-spacing: 0;
}
```

Do not define:

- table colors
- row heights
- borders
- hover styles
- typography

Those belong to the Table component/system.

---

# 16. Focus State

Create a consistent accessible focus-visible foundation.

Use:

```css
:focus-visible {
  outline: 2px solid var(--color-focus);
  outline-offset: 2px;
}
```

Do NOT remove focus indicators.

Do NOT use:

```css
*:focus {
  outline: none;
}
```

unless an equivalent accessible focus treatment is explicitly implemented.

---

# 17. Selection

If the design system supports branded text selection, use semantic tokens:

```css
::selection {
  background: var(--color-selection);
  color: var(--color-selection-foreground);
}
```

If these tokens do not exist yet, do not invent arbitrary colors.

---

# 18. Accessibility

The Base CSS layer must preserve accessibility.

Ensure:

- keyboard focus remains visible
- native form behavior is preserved
- semantic HTML is not visually or behaviorally broken
- disabled controls remain distinguishable
- touch interactions remain usable
- reduced-motion preferences are respected

Do not use global CSS that disables accessibility behavior.

---

# 19. Reduced Motion

Add a reduced-motion foundation.

Example:

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

If the project uses GSAP, Lenis, Framer Motion, or another animation library, note that those systems must also explicitly respect reduced-motion preferences.

Do not assume CSS alone is sufficient.

---

# 20. Do Not Add Design Tokens Yet

This task is NOT responsible for creating the complete:

- Color System
- Typography System
- Spacing System
- Layout System
- Border System
- Radius System
- Shadow System
- Icon System
- Forms System
- Media System
- Responsive System

Those are separate stages.

Base CSS may reference semantic variables such as:

```text
--color-background
--color-foreground
--color-placeholder
--color-focus
--font-sans
--text-body-md
--leading-body
```

but do not invent an entire token architecture.

---

# 21. Tailwind CSS v4 Compatibility

The project uses Tailwind CSS v4.

Keep Base CSS compatible with:

```css
@import "tailwindcss";
```

Do not use Tailwind v3-specific configuration patterns unless the existing project explicitly requires them.

Do not create a traditional `tailwind.config.js` only for defining the base reset.

Prefer modern Tailwind v4 CSS-first architecture.

---

# 22. Keep Base CSS Minimal

The Base CSS layer should contain only:

```text
Global reset
Document defaults
Body defaults
Typography normalization
Link normalization
List normalization
Button normalization
Form normalization
Media normalization
Table normalization
Focus behavior
Accessibility defaults
Reduced-motion behavior
```

Do not turn Base CSS into a component stylesheet.

---

# 23. File Structure

If appropriate for the project, use:

```text
styles/
├── globals.css
├── base.css
├── tokens.css
└── utilities.css
```

`globals.css` should act as the entry point.

Example:

```css
@import "tailwindcss";

@import "./base.css";
@import "./tokens.css";
@import "./utilities.css";
```

If the project already has a different structure, follow the existing architecture instead of creating unnecessary files.

---

# 24. Final Base CSS Checklist

Before finishing, verify:

[ ] `box-sizing: border-box` is globally applied

[ ] HTML minimum width is defined

[ ] Mobile text-size adjustment is normalized

[ ] Body margin is reset

[ ] Body minimum height is defined

[ ] Body minimum width is defined

[ ] Body uses semantic theme variables

[ ] Heading margins are reset

[ ] Paragraph margins are reset

[ ] Links are normalized

[ ] Lists are normalized

[ ] Buttons are normalized

[ ] Form controls inherit fonts

[ ] Inputs can use full available width

[ ] Textarea resize behavior is defined

[ ] Placeholder is normalized

[ ] Images are responsive

[ ] Video is responsive

[ ] SVG is normalized

[ ] Tables are normalized

[ ] Focus-visible state exists

[ ] Reduced-motion behavior exists

[ ] No accessibility behavior is disabled

[ ] No random colors are hardcoded

[ ] No random spacing values are introduced

[ ] No component-specific styling is added

[ ] No page-specific styling is added

[ ] No unnecessary Tailwind utilities are created

---

# Expected Output

After inspecting the project, implement the Base CSS Foundation.

Return:

1. Files created or modified
2. Final Base CSS
3. Short explanation of what was normalized
4. Any existing CSS conflicts that were found
5. Any assumptions that must be addressed before starting the next design-system stage

Do not proceed to the Color System or other theme architecture unless explicitly instructed.