# Task: Form Feature UI Theme with Tailwind CSS

## Goal

Create a clean, minimal, responsive UI theme for the existing `forms` feature in Next.js using Tailwind CSS.

Use the attached screenshot as the visual reference. Focus only on styling and layout, not functionality.

## 1. Design Tokens

Use Tailwind's existing utility classes and theme tokens. Extend the theme only when necessary.

### Colors

| Element             | Color     |
| ------------------- | --------- |
| Page background     | `#F1F1F1` |
| Card background     | `#FFFFFF` |
| Primary text        | `#1C1C27` |
| Secondary text      | `#6B7280` |
| Border              | `#D6D6D6` |
| Primary button      | `#1C1C27` |
| Primary button text | `#FFFFFF` |
| Focus               | `#2563EB` |
| Success             | `#22C55E` |
| Input background    | `#FFFFFF` |

Use semantic theme tokens for reusable colors instead of repeating hex values throughout components.

## 2. Typography

- Font: `font-sans` using the existing project font.
- Page heading: `text-3xl font-normal`
- Page subtitle: `text-xl text-muted-foreground`
- Section heading: `text-sm font-semibold`
- Card heading: `text-sm font-medium`
- Form labels: `text-sm font-medium`
- Input text: `text-sm`
- Helper text: `text-xs text-muted-foreground`
- Button text: `text-sm font-medium`

Keep typography consistent. Avoid unnecessary font sizes and weights.

## 3. Layout & Widths

### Page Container

- `min-h-screen`
- `bg-background`
- `mx-auto`
- `w-full max-w-7xl`
- `px-4 md:px-6`
- `py-8`

### Form Builder Layout

Use a responsive two-column grid:

- Builder column: approximately 60%
- Preview column: approximately 40%
- Gap: `gap-6`
- Mobile: single column
- Desktop: `grid-cols-[minmax(0,3fr)_minmax(0,2fr)]`

The preview should remain visible while scrolling on desktop using `lg:sticky lg:top-6 lg:self-start`.

## 4. Spacing & Borders

Use Tailwind's default spacing scale.

- Section gap: `gap-6`
- Card padding: `p-4`
- Form field gap: `space-y-4`
- Label-to-input gap: `space-y-1.5`
- Input padding: `px-3 py-2`
- Card radius: `rounded-lg`
- Input radius: `rounded-md`
- Border: `border border-border`

Avoid arbitrary spacing values unless required to match the reference.

## 5. Form Inputs

Apply consistent styling to all input types.

Base input classes:

`w-full min-h-11 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50`

Requirements:

- Consistent input heights
- Visible focus states
- Accessible labels
- Proper disabled and error states
- Textarea with appropriate minimum height
- Checkboxes and switches using semantic colors
- Required indicators beside labels

## 6. Cards & Question Editor

- White card background
- Subtle gray border
- `rounded-lg`
- Minimal or no shadow
- Consistent padding
- Clear section headers
- Question cards visually separated
- Drag handles and delete icons aligned
- Question controls responsive on smaller screens

Avoid unnecessary nested borders and decorative elements.

## 7. Buttons

### Primary

`bg-primary text-primary-foreground hover:bg-primary/90`

### Secondary

`border border-border bg-background hover:bg-muted`

### Destructive

`text-destructive hover:bg-destructive/10`

Common styling:

`inline-flex min-h-10 items-center justify-center rounded-md px-4 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`

## 8. Live Preview

- White outer card with subtle border
- Inner form container with a dark thin border
- Consistent question spacing
- Same field styling as the actual published form
- Responsive width
- No horizontal overflow
- Form preview updates should not be affected by styling changes

## 9. Tailwind Implementation Rules

1. Use Tailwind CSS utilities for all styling.
2. Reuse existing project tokens and components where possible.
3. Define missing semantic tokens in the existing Tailwind theme configuration or CSS theme layer, according to the installed Tailwind version.
4. Avoid inline styles, CSS modules, and unnecessary custom CSS.
5. Do not introduce a new UI library.
6. Avoid excessive arbitrary values and duplicated utility strings.
7. Use responsive Tailwind variants.
8. Maintain accessible focus, contrast, and interactive states.
9. Follow the existing project folder structure and `feature.md` rules.
10. Do not modify Zustand, hooks, services, types, API logic, or feature behavior.

## 10. Expected Result

A minimal, professional form builder interface matching the screenshot's overall visual style:

- Light gray page background
- White cards with subtle borders
- Clean typography
- Consistent inputs and controls
- Spacious two-column builder and preview layout
- Responsive design
- Centralized Tailwind design tokens

**Important:** First inspect the existing Tailwind setup and reusable components. Reuse the project's current styling conventions instead of creating a separate design system. Modify only the files necessary for the form feature's theme and layout.
