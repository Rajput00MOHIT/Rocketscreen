# About Us Page (`/about`) — Phase 0 Architecture & Setup

**Reference Design**: `Rocketscreen About Us Design.pdf`  
**Target Route**: `/about` (`src/app/about/page.tsx`)  
**Status**: Phase 0 Complete (Architecture, Folder Setup & Asset Audit)

---

## 1. Existing Architecture Findings

- **Framework**: Next.js 16 (App Router) with React 19, TypeScript, and Tailwind CSS v4.
- **Root Layout (`src/app/layout.tsx`)**: Automatically renders the global `<Navbar />` above `{children}` with `pt-[72px]`, so page components do not mount `<Navbar />` themselves.
- **Page Composition Pattern**: Marketing pages (`/pricing`, `/resources`, `/integrations`, `/book-a-demo`) live in `src/app/<route>/page.tsx` and compose modular section components from `src/components/<domain>/`, followed by `<Footer />` and `<FixedBottomCTA />` from `@/components/layout`.
- **Styling & Animation Conventions**:
  - Colocated CSS files (e.g. `about-hero.css`) or CSS Modules using project tokens (`#D91C8A` / `--color-primary`, `#171717` / `--color-text-primary`, `#666673` / `--color-text-secondary`, `#F8F9FB`).
  - Subtle CSS entrance keyframes (`fadeInUp`) and `@media (prefers-reduced-motion: reduce)` fallbacks.

---

## 2. Routing Information

- **Existing Route Constant**: `ROUTES.marketing.about` is already defined as `'/about'` in [`src/lib/constants/routes.ts`](../../src/lib/constants/routes.ts).
- **Existing Links**: [`FOOTER_COMPANY_LINKS`](../../src/components/layout/Footer/footer-data.ts) already links *"About Us"* to `ROUTES.marketing.about` (`/about`).
- **Route Entry Point**: `src/app/about/page.tsx` (previously non-existent; prepared in Phase 0).

---

## 3. Folder Structure & Component Responsibilities

Adapted to the repository's established `src/components/<page>/` pattern:

```text
src/
├── app/
│   └── about/
│       └── page.tsx                    # Route entry point (/about)
└── components/
    └── about/
        ├── AboutHero/                  # Section 1: Eyebrow "About us", H1 "Making Every Screen More Meaningful.", MacBook dashboard visual
        ├── AboutStory/                 # Section 2: "A Better Way to Manage Every Screen" two-column narrative + window illustration
        ├── Leadership/                 # Section 3: "Meet RocketScreens Leadership" (Scott Preszler & Nick Padgett)
        ├── MissionVision/              # Section 4: "Discover the Benefits of RocketScreens" (Our Mission & Our Vision 2-column grid)
        ├── CoreValues/                 # Section 5: "What Drives Everything We Do" (4 cards: Simplicity, Connection, Innovation, Reliability)
        ├── PlatformCapabilities/       # Section 6: "One Platform. Endless Screen Possibilities" (4 interactive/navigable capability rows)
        └── index.ts                    # Barrel export for all About Us sections
```

---

## 4. Reusable Component Mapping

The following existing components and utilities will be reused without modification:

| Component / Utility | Source | Usage on `/about` |
| :--- | :--- | :--- |
| **Global Header (`Navbar`)** | `src/app/layout.tsx` | Automatically rendered at top of page |
| **App Download CTA (`FixedBottomCTA`)** | `@/components/layout` | Persistent bottom app download bar |
| **Global Footer (`Footer`)** | `@/components/layout` | Standard 4-column footer at bottom of page |
| **Layout Container (`Container`)** | `@/components/ui` | Max-width page alignment (`size="xl"`) |
| **Routes Map (`ROUTES`)** | `@/lib/constants/routes` | Navigation links in Core Values & Platform Capabilities |
| **Class Merger (`cn`)** | `@/lib/utils` | Conditional class composition |

---

## 5. Asset Audit & Inventory

Inspection of `src/assets/` confirmed that **shared brand assets** exist, while **About Us-specific illustrations and portraits** are not yet present in `src/assets/about/`:

| Section | Required Asset | Status in `src/assets/` | Action Required in Implementation Phases |
| :--- | :--- | :--- | :--- |
| **Header / Footer / CTA** | `rocketscreens-logo.svg`, `Google Play badge.png`, `App Store badge.png` | **Available** | Reuse existing assets |
| **1. AboutHero** | MacBook Pro RocketScreens Analytics Dashboard mockup | **Missing** | Provide asset in `src/assets/about/` or extract/supply high-res PNG |
| **2. AboutStory** | Browser/dashboard pink-orange window illustration | **Missing** | Supply asset in `src/assets/about/` |
| **3. Leadership** | Circular portraits for **Scott Preszler** & **Nick Padgett** | **Missing** | Supply portrait images in `src/assets/about/` (do not substitute stock photos) |
| **4. MissionVision** | **Our Mission** (puzzle pieces) & **Our Vision** (target + arrow) | **Missing** | Supply assets in `src/assets/about/` |
| **5. CoreValues** | 4 pink 3D graphics (Simplicity cubes, Connection nodes, Innovation flower, Reliability shield) | **Missing** | Supply assets in `src/assets/about/` |
| **6. PlatformCapabilities** | Text-only 4-row feature list (no images required) | N/A | Pure typography & borders |

---

## 6. Dependencies

- No new npm dependencies are required.
- Uses existing `next/image`, `next/link`, `lucide-react` (arrows), and Tailwind CSS / colocated CSS.

---

## 7. Implementation Sequence

1. **Phase 1**: `AboutHero` — Eyebrow badge, 2-line heading, description, MacBook dashboard showcase, and subtle pink/peach ambient glow.
2. **Phase 2**: `AboutStory` — *"A Better Way to Manage Every Screen"* with left narrative + pink bottom divider and right illustration card.
3. **Phase 3**: `Leadership` — *"Meet RocketScreens Leadership"* 2-column grid with circular pink-bordered portraits (`Scott Preszler`, `Nick Padgett`).
4. **Phase 4**: `MissionVision` — *"Discover the Benefits of RocketScreens"* 2-column grid (*Our Mission* & *Our Vision*).
5. **Phase 5**: `CoreValues` — *"What Drives Everything We Do"* 4-column cards with *"Explore solution →"* links and 3D bottom graphics.
6. **Phase 6**: `PlatformCapabilities` — *"One Platform. Endless Screen Possibilities"* 4-row list.
7. **Phase 7**: Final responsive, accessibility, and build verification.

---

## 8. Unresolved Decisions / Asset Needs

- **Missing Visual Assets**: Before implementing Sections 1–5, the bespoke illustrations and leadership portraits shown in `Rocketscreen About Us Design.pdf` should be exported from Figma into `src/assets/about/` (or extracted from the Figma design) so no generic stock imagery is used.
- **App Download CTA Position**: On the PDF, the App Download CTA appears directly beneath the Hero section, whereas across all other implemented pages (`/`, `/product`, `/solutions`, `/pricing`, `/resources`, `/integrations`, `/book-a-demo`) `FixedBottomCTA` is rendered as a fixed bottom viewport bar. Confirm whether `/about` should keep the standard `<FixedBottomCTA />` bar or render an inline banner.
