# RocketScreens — Project Structure & Architectural Guide

This document provides a comprehensive architectural guide for developers working on the RocketScreens platform. It establishes clear conventions for folder responsibilities, file naming, styling strategies, and asset handling.

---

## 1. Architectural Philosophy

RocketScreens follows a **Hybrid Layered & Feature-Oriented Architecture**:

1. **Shared Foundation (`src/components/ui/`, `src/styles/tokens/`, `src/lib/`)**:
   - Primitive, agnostic building blocks (Button, Container, Card, Badge, Heading, Text).
   - Strict design tokens (colors, typography, radii, spacing, elevation).
   - Zero business logic; completely reusable.

2. **Shared Layout & Cross-Page Marketing (`src/components/layout/`, `src/components/marketing/`, `src/components/navigation/`)**:
   - Persistent page shells (`Navbar`, `MobileNavbar`, `Footer`, `FixedBottomCTA`).
   - Cross-page marketing sections approved and reused across multiple routes (`BenefitsSection`, `FAQSection`, `GettingStartedSection`, `TestimonialsSection`).

3. **Page-Specific Feature Modules (`src/components/[page]/` and `src/features/[feature]/`)**:
   - High-cohesion modules grouped by route or capability.
   - For example:
     - `src/components/integrations/`: IntegrationHero, IntegrationCategories, ExploreIntegrations, IntegrationCard.
     - `src/components/pricing/`: PricingHero, PricingPlans, BusinessAppsCategories, PricingBenefits, PricingFAQ.
     - `src/components/resources/`: ResourcesHero, ResourceCategories, BlogInsights.
     - `src/features/product/`: ProductHero, Capabilities, Channels, ConnectApps, Players.
     - `src/features/solutions/`: SolutionsHero, TeamClearerView, AchieveSolutions, AchieveSpaces.

---

## 2. Directory Responsibilities

### `src/app/` (Next.js App Router)
Houses route handlers, metadata, and page entry points. Pages are kept thin and declarative:
- **`src/app/page.tsx`**: Homepage composition.
- **`src/app/product/page.tsx`**: Product overview.
- **`src/app/solutions/page.tsx`**: Solutions page.
- **`src/app/pricing/page.tsx`**: Pricing page.
- **`src/app/resources/page.tsx`**: Resources page.
- **`src/app/integrations/page.tsx`**: Integrations page.
- **`src/app/layout.tsx`**: Root layout providing Navbar, global CSS, and HTML body framing.

### `src/components/`
- **`ui/`**: Base UI primitives (`Button`, `Card`, `Container`, `Icon`, `Badge`, `Divider`).
- **`navigation/`**: Header navbar, desktop dropdowns, mobile drawer, responsive toggle.
- **`layout/`**: Global site footer, legal links, fixed bottom download banner (`FixedBottomCTA`).
- **`marketing/`**: Reusable marketing sections (`Hero`, `BenefitsSection`, `FAQSection`, `GettingStartedSection`, `TestimonialsSection`, `PricingSection`).
- **`integrations/`**: Sections and cards specific to `/integrations`.
- **`pricing/`**: Sections and cards specific to `/pricing`.
- **`resources/`**: Sections and cards specific to `/resources`.

### `src/features/`
Domain-specific modules for deep product workflows:
- **`product/`**: Product interactive sections and capability data.
- **`solutions/`**: Team clearer view data, solution cards, and spaces data.

### `src/assets/`
Organized asset library:
- **`brand/`**: SVG & PNG marks, primary logos, wordmarks.
- **`integration/`**: 3D category cards and central integration hero hub illustration.
- **`pricing/`**: 3D pricing cards illustration.
- **`resources/`**: Blog cards photography and resource category graphics.
- **`Download/`**: App Store and Google Play store badges.

### `src/lib/`
- **`constants/`**:
  - `routes.ts`: Centralized route constants (`ROUTES`).
  - `navigation.ts`: Navbar items, dropdown menus, and action links.
  - `brand.ts`: Brand naming and descriptions.
- **`config/`**: Site metadata, environment variables.
- **`utils/`**: `cn` helper for class name merging.

### `src/styles/`
- **`globals/globals.css`**: Tailwind v4 initialization, CSS custom properties (`--color-primary`, `--color-text-primary`, `--radius-md`, etc.).
- **`tokens/`**: TypeScript design token definitions (colors, typography, breakpoints, motion).

---

## 3. Naming Conventions

| Entity | Convention | Example |
| :--- | :--- | :--- |
| **Component Files** | PascalCase | `IntegrationHero.tsx`, `PricingCard.tsx` |
| **Component Folders** | PascalCase | `IntegrationHero/`, `ExploreIntegrations/` |
| **Component Styles** | kebab-case matching folder | `integration-hero.css`, `explore-integrations.css` |
| **Data / Config Files** | kebab-case | `integration-data.tsx`, `footer-data.ts` |
| **Custom Hooks** | camelCase (`use...`) | `useScrollPosition.ts`, `useMediaQuery.ts` |
| **Utility Functions** | camelCase | `cn.ts`, `formatCurrency.ts` |
| **Constants** | UPPER_SNAKE_CASE | `ROUTES`, `MARKETING_NAV_ITEMS` |
| **TypeScript Types** | PascalCase | `IntegrationCardItem`, `NavItem` |
| **Assets** | kebab-case or descriptive clean names | `hero-illustration.png`, `rocketscreens-logo.svg` |

---

## 4. Styling Conventions

1. **Tokens Over Hardcoded Hex Values**:
   Use established CSS variables or token classes:
   - Primary Brand Color: `#D91C8B` / `var(--color-primary)`
   - Dark Navy Text: `#171717` / `var(--color-text-primary)`
   - Muted Text: `#666673` / `#52525B`
   - Light Background: `#FAFAFB` / `#F8F9FB`
   - Borders: `#E5E7EB` / `var(--color-border)`

2. **Colocated CSS Files**:
   Complex multi-element components use a colocated CSS file imported in the component (`import './integration-hero.css';`), using BEM-like scoped classes (`.integration-hero-section`, `.integration-hero-heading`, `.integration-hero-showcase`).

3. **Responsive Breakpoints**:
   Follow standard device widths:
   - Mobile: `< 640px`
   - Tablet: `640px - 1023px`
   - Desktop: `1024px - 1279px`
   - Large Desktop: `1280px+`

4. **Accessibility & Reduced Motion**:
   Always include `@media (prefers-reduced-motion: reduce)` in animations to respect accessibility preferences.
