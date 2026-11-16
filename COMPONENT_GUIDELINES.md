# RocketScreens — Component Guidelines & Best Practices

This guide outlines best practices for authoring, modifying, and reusing components across the RocketScreens codebase.

---

## 1. Creating a New Component

When creating a new component, organize it into its own folder containing:
1. `ComponentName.tsx` — The implementation.
2. `component-name.css` — Scoped component styles.
3. `index.ts` — Clean barrel export.

### Example Template

```tsx
// src/components/example/ExampleSection/ExampleSection.tsx
import React from 'react';
import { Container } from '@/components/ui';
import './example-section.css';

export interface ExampleSectionProps {
  title?: string;
  description?: string;
  className?: string;
}

export function ExampleSection({
  title = 'Default Title',
  description = 'Default supporting description.',
  className = '',
}: ExampleSectionProps) {
  return (
    <section
      aria-labelledby="example-title"
      className={['example-section', className].filter(Boolean).join(' ')}
    >
      <Container size="xl">
        <div className="example-section-content">
          <h2 id="example-title" className="example-title">
            {title}
          </h2>
          <p className="example-description">{description}</p>
        </div>
      </Container>
    </section>
  );
}
```

```ts
// src/components/example/ExampleSection/index.ts
export * from './ExampleSection';
export { ExampleSection as default } from './ExampleSection';
```

---

## 2. Reusing Shared Marketing Components

Common marketing sections have already been designed, approved, and battle-tested. Always reuse them instead of writing duplicated markup:

| Section | Component | Source |
| :--- | :--- | :--- |
| **Benefits (4 Cards)** | `<BenefitsSection />` | `@/components/marketing` |
| **FAQs Accordion + CTA** | `<FAQSection />` | `@/components/marketing` |
| **Get Started (4 Steps)** | `<GettingStartedSection />` | `@/components/marketing` |
| **Testimonials Carousel** | `<TestimonialsSection />` | `@/components/marketing` |
| **Bottom Download Bar** | `<FixedBottomCTA />` | `@/components/layout` |
| **Site Footer** | `<Footer />` | `@/components/layout` |

---

## 3. Image Optimization with `next/image`

Always use `next/image` for image rendering:
- Static imports (`import img from '@/assets/...'`) provide automatic width, height, and blur placeholder generation.
- Add `priority` to above-the-fold hero imagery to eliminate Largest Contentful Paint (LCP) delays.
- Always provide descriptive, accessible `alt` attributes.
- Specify responsive `sizes` (e.g. `sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 860px"`).

---

## 4. Animation Guidelines

1. **Subtle & Performant**:
   - Limit animated properties to `opacity` and `transform` for GPU acceleration.
   - Use cubic-bezier easing (`cubic-bezier(0.16, 1, 0.3, 1)`) for natural decelerations.
2. **Reduced Motion**:
   - Always include `@media (prefers-reduced-motion: reduce)` disabling translations and indefinite animations.
3. **Restrained Floating**:
   - Ambient floating animations should have a gentle vertical translation (e.g. `translateY(-6px)`) with long durations (5s to 7s).

---

## 5. Accessibility (a11y) Standards

- **Semantic HTML**: Use `<header>`, `<main>`, `<section>`, `<nav>`, `<footer>`, `<aside>`, `<h1>`-`<h3>`, `<button>`, and `<a>`.
- **Buttons vs. Links**:
  - If it navigates to a new URL, use `<Link href="...">` or `<a>`.
  - If it triggers client-side state (filtering, toggling an accordion, closing a modal), use `<button type="button">`.
- **Keyboard Navigation**:
  - Interactive elements must be focusable via Tab.
  - Visible focus indicators must be provided (`:focus-visible` with `#D91C8B` outline).
- **ARIA Attributes**:
  - Use `aria-expanded` on accordion triggers.
  - Use `aria-pressed` on filter toggle buttons.
  - Use `aria-label` or `aria-labelledby` for sections and icon-only buttons.
