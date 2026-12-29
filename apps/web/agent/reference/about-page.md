# Next.js About Page Reference

Use for the task: create an About page with a title and a description.
Stack: Next.js App Router, TypeScript, Tailwind CSS.

## Requirements

1. Route is `/about`, file is `app/about/page.tsx`.
2. Page has a **title** and a **description**.
3. Content width is **60%** of the page, using `w-3/5`.
4. Content is **centered** horizontally with `mx-auto`, and text is centered with `text-center`.
5. Styling uses **Tailwind CSS only**. No inline styles or extra CSS files.
6. HTML is **semantic**: `main`, `section`, `header`, `h1`, `p`.
7. It is a Server Component. Do not add `"use client"`.

## File location

```
app/
  about/
    page.tsx
```

## Semantic structure

```
<main>                    page's primary content landmark
  <section>               the about content block (60% wide, centered)
    <header>
      <h1>                page title (only one h1 per page)
    </header>
    <p>                   description
  </section>
</main>
```

Rules:
- Exactly one `<h1>` on the page.
- Use `<main>` once. Do not nest it in another `<main>`.
- Do not use `<div>` where a semantic element fits.
- Link the section to its heading with `aria-labelledby` and a matching `id`.

## Tailwind classes

| Purpose                     | Classes                          |
|-----------------------------|----------------------------------|
| Page wrapper, vertical room | `min-h-screen py-16`             |
| 60% width, centered block   | `w-3/5 mx-auto`                  |
| Centered text               | `text-center`                    |
| Title                       | `text-4xl font-bold tracking-tight` |
| Description                 | `mt-6 text-lg leading-8 text-gray-600` |

`w-3/5` equals `width: 60%` in Tailwind.

## Code

```tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about who we are and what we do.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen py-16">
      <section
        aria-labelledby="about-title"
        className="mx-auto w-3/5 text-center"
      >
        <header>
          <h1
            id="about-title"
            className="text-4xl font-bold tracking-tight"
          >
            About Us
          </h1>
        </header>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          We build simple, reliable software. Our team focuses on clear design,
          fast performance, and tools that people enjoy using every day.
        </p>
      </section>
    </main>
  );
}
```

## Checklist before finishing

- [ ] File is at `app/about/page.tsx`
- [ ] Content block uses `w-3/5` and `mx-auto`
- [ ] Text is centered with `text-center`
- [ ] One `<h1>` for the title, one `<p>` for the description
- [ ] Uses `main`, `section`, `header` (no generic `div` wrappers)
- [ ] Only Tailwind classes, no inline styles
- [ ] Metadata exported

## Notes

- Replace the title and description text with the values the user gives.
- If the user gives no text, use the sample text above and say so in the report.
- Do not add images, buttons, navigation, or extra sections unless asked.
- On narrow phones, 60% width is tight. Only change this if the user asks, for example `w-full md:w-3/5`.