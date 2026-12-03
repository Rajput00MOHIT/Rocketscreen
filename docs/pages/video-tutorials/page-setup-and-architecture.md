# RocketScreens Video Tutorials Page — Phase 0: Setup & Architecture

**Reference Design**: `Rocketscreen video Design.pdf`  
**Target Route**: `/resources/video-tutorials`  
**Status**: Phase 0 Complete (Architecture Audit, Planning & Readiness — No UI Implemented)

---

## 1. Project Architecture Audit

- **Framework & Build Tooling**: Next.js 16.4.3 (App Router, Turbopack/Webpack), React 19.3.0, TypeScript 6.0.3, Tailwind CSS v4.3.3, ESLint 9 (`eslint-config-next`).
- **Application Entry Point**:
  - [`src/app/layout.tsx`](../../../src/app/layout.tsx) renders the root HTML/body shell, loads global CSS ([`src/styles/globals/globals.css`](../../../src/styles/globals/globals.css)), and mounts the persistent `<Navbar />` with `pt-[72px]` content offset.
- **Page Composition Pattern**:
  - Marketing pages live under `src/app/<route>/page.tsx` and compose modular section components from `src/components/<domain>/`, ending with `<Footer />` and `<FixedBottomCTA />` from `@/components/layout`.
- **Styling & Animation Conventions**:
  - Component-scoped CSS files (e.g., `resources-hero.css`, `explore-integrations.css`) or CSS Modules using project tokens (`#D91C8A` primary pink, `#171717` dark navy text, `#666673` muted grey, `#F8F9FB` card surface, `#E5E7EB` borders).
  - Restrained CSS keyframes (`fadeInUp`) and `IntersectionObserver` scroll reveals with `@media (prefers-reduced-motion: reduce)` fallbacks.
- **Video / Modal Capabilities**:
  - No dedicated reusable video player modal component currently exists in `src/components/ui/` or `src/components/shared/`.
  - `src/types/media.d.ts` provides media import declarations, and `HeroAnimationCard.tsx` uses a native `<video>` tag for the homepage hero card.

---

## 2. Existing Routing Analysis

- **Centralized Route Map**: [`src/lib/constants/routes.ts`](../../../src/lib/constants/routes.ts) defines `ROUTES.marketing` (`/`, `/product`, `/features`, `/solutions`, `/integrations`, `/pricing`, `/resources`, `/about`, `/contact`, `/faq`).
- **Resources Route**: [`src/app/resources/page.tsx`](../../../src/app/resources/page.tsx) currently serves `/resources`. No nested routes exist under `src/app/resources/`.
- **Existing Links to Video Tutorials**:
  - [`FOOTER_RESOURCES_LINKS`](../../../src/components/layout/Footer/footer-data.ts#L22): `{ label: 'Video Tutorials', href: ROUTES.marketing.resources }`
  - [`ResourceCategories`](../../../src/components/resources/ResourceCategories/ResourceCategories.tsx#L32): `Video Tutorials` card (`Watch Videos`) currently uses `ctaHref: '#video-tutorials'`.
- **Navbar**: [`MARKETING_NAV_ITEMS`](../../../src/lib/constants/navigation.ts#L34) links `Resources` directly to `/resources` (`hasDropdown: false`).

---

## 3. Proposed Page Route

- **Route**: `/resources/video-tutorials` (`src/app/resources/video-tutorials/page.tsx`)
- **Route Constant Addition (Future Implementation Phase)**: Add `videoTutorials: '/resources/video-tutorials'` under `ROUTES.marketing` in `src/lib/constants/routes.ts`.
- **Navigation Integration (Future Implementation Phase)**:
  - Update `ResourceCategories` (`Video Tutorials` card `ctaHref`) and `FOOTER_RESOURCES_LINKS` (`Video Tutorials`) to point to `ROUTES.marketing.videoTutorials` (`/resources/video-tutorials`).
  - No conflicts with existing routes; `/resources` remains intact.
- **Route Creation Status**: **Pending** until Phase 1 implementation (per Phase 0 strict boundary: no UI files created yet).

---

## 4. Existing Shared Components Inventory

| Component | Source | Reuse Strategy | Notes |
| :--- | :--- | :--- | :--- |
| **Global Header (`Navbar`)** | `src/components/navigation/Navbar.tsx` | **Reused automatically** | Mounted by `src/app/layout.tsx` |
| **App Download Strip (`FixedBottomCTA`)** | `src/components/layout/FixedBottomCTA.tsx` | **Reuse / Evaluate inline placement** | Currently `position: fixed; bottom: 0` across all pages; PDF shows it inline below Hero |
| **Global Footer (`Footer`)** | `src/components/layout/Footer/Footer.tsx` | **Reused as-is** | 4-column layout with Company, Resources, Contact, Legal bar |
| **Layout Container (`Container`)** | `src/components/ui/Container.tsx` | **Reused as-is** | `size="xl"` centered max-width wrapper |
| **Buttons & Icons** | `src/components/ui/Button.tsx`, `lucide-react` | **Reused as-is** | Play, ChevronLeft, ChevronRight icons |
| **Filter Pill Styling Pattern** | `src/components/integrations/ExploreIntegrations/explore-integrations.css` | **Reference pattern** | Same `#D91C8B` active pill + `#FFFFFF` / `#E5E7EB` inactive pills |

---

## 5. Proposed Component Architecture

| Component | Status | Proposed Location | Responsibilities | Dependencies |
| :--- | :--- | :--- | :--- | :--- |
| `WebsiteHeader` | Exists (`Navbar`) | `src/app/layout.tsx` | Global navigation bar | `MARKETING_NAV_ITEMS` |
| `VideoTutorialsHero` | **New** | `src/components/resources/VideoTutorials/VideoTutorialsHero/` | Eyebrow `"Video Tutorials"`, H1 `"Get Started with RocketScreens"`, description, central 3D video player illustration | `Container`, `next/image`, hero illustration asset |
| `AppDownloadStrip` | Exists (`FixedBottomCTA`) | `src/components/layout/FixedBottomCTA.tsx` | App store badges + `"Let's Talk"` CTA | Store badges, `ROUTES` |
| `TutorialCategories` | **New** (or integrated in `VideoTutorialsDirectory`) | `src/components/resources/VideoTutorials/TutorialCategories/` | Category filter pills (`All`, `Multipurpose`, `Sales Teams`, `Dashboards and Analytics`, `Productivity`) | React state / callback |
| `TutorialGrid` | **New** | `src/components/resources/VideoTutorials/TutorialGrid/` | 2-column responsive grid + empty/loading states | `TutorialCard` |
| `TutorialCard` | **New** | `src/components/resources/VideoTutorials/TutorialCard/` | Video thumbnail, centered pink play button trigger, tutorial title | `next/image`, `lucide-react` |
| `TutorialVideoModal` | **New** | `src/components/resources/VideoTutorials/TutorialVideoModal/` | Accessible modal dialog for video playback (or unavailability notice when video URL is absent) | `Escape` key handler, focus trap |
| `TutorialPagination` | **New** | `src/components/resources/VideoTutorials/TutorialPagination/` | `Previous`, numbered pages (`1`, `2`, `3`, `...`, `67`, `68`), `Next` controls | Pagination state |
| `WebsiteFooter` | Exists (`Footer`) | `src/components/layout/Footer/Footer.tsx` | Global site footer | `footer-data.ts` |

---

## 6. Proposed Folder & File Structure

```text
src/
├── app/
│   └── resources/
│       ├── page.tsx                              # Existing /resources page
│       └── video-tutorials/
│           └── page.tsx                          # Future /resources/video-tutorials route
└── components/
    └── resources/
        ├── index.ts                              # Existing barrel export (to be extended)
        └── VideoTutorials/
            ├── VideoTutorialsHero/
            │   ├── VideoTutorialsHero.tsx
            │   ├── video-tutorials-hero.css
            │   └── index.ts
            ├── TutorialDirectory/                # Coordinates filter, grid, pagination, modal
            │   ├── TutorialDirectory.tsx
            │   ├── tutorial-directory.css
            │   ├── tutorials-data.ts
            │   └── index.ts
            ├── TutorialCard/
            │   ├── TutorialCard.tsx
            │   ├── tutorial-card.css
            │   └── index.ts
            ├── TutorialPagination/
            │   ├── TutorialPagination.tsx
            │   ├── tutorial-pagination.css
            │   └── index.ts
            └── index.ts
```

---

## 7. Asset Inventory

| Asset | Required For | Status | Location / Expected Spec |
| :--- | :--- | :--- | :--- |
| RocketScreens Logo | Header & Footer | **Available** | `src/assets/brand/logo/rocketscreens-logo.svg` |
| Google Play Badge | App Download Strip | **Available** | `src/assets/Download/Google Play badge.png` |
| Apple App Store Badge | App Download Strip | **Available** | `src/assets/Download/App Store badge.png` |
| Hero 3D Video Player + Thumbs-Up | `VideoTutorialsHero` | **Missing (Pending)** | High-res transparent PNG matching PDF Hero visual (note: `section 2/video.png` is a different 3D camera asset) |
| Tutorial Thumbnails (4+ items) | `TutorialCard` | **Missing (Pending)** | 16:9 high-res screenshots for *Account Sign-up*, *Navigate Home Screen*, *Create a Channel*, *Upload Content* |
| Tutorial Video Sources | `TutorialVideoModal` | **Missing (Pending)** | Real MP4/Vimeo/YouTube URLs or CMS integration |

---

## 8. Design System Reference

- **Colors**:
  - Primary Pink: `#D91C8A` (`--color-primary`), hover `#C3197C`
  - Dark Navy Heading: `#171717` (`--color-text-primary`)
  - Muted Grey Body: `#666673` (`--color-text-secondary`)
  - Card / Thumbnail Surface: `#F8F9FB`
  - Borders: `#E5E7EB` / `#E3E3E8`
- **Typography**: Sans-serif system stack (`--font-sans`), bold/semibold headings (`36px–56px` hero, `36px–44px` section headings), `15px–18px` body.
- **Radii & Shadows**: `9999px` for eyebrow/filter pills, `12px–16px` for tutorial cards, `8px` for pagination active box (`36px × 36px`), soft ambient pink radial glow behind hero visual.
- **Container & Breakpoints**: `Container size="xl"` (`max-width: 1240px`), breakpoints at `640px` (sm), `768px` (md), `1024px` (lg), `1280px` (xl).

---

## 9. Data Architecture Proposal

```ts
export type TutorialCategory =
  | 'All'
  | 'Multipurpose'
  | 'Sales Teams'
  | 'Dashboards and Analytics'
  | 'Productivity';

export interface VideoTutorialItem {
  id: string;
  title: string;
  category: Exclude<TutorialCategory, 'All'>;
  thumbnailSrc: StaticImageData | string;
  thumbnailAlt: string;
  videoUrl?: string;
  duration?: string;
  description?: string;
  displayOrder: number;
  isPublished: boolean;
}
```

- **Category Filtering**: Client-side filter over `isPublished` items, resetting `currentPage` to `1` on category change.
- **Pagination**: Slice filtered items by `pageSize` (4 per page in a 2×2 grid matching the PDF); render `Previous`, numbered pages with ellipsis (`...`), and `Next` with disabled states on boundaries.
- **Playback**: Clicking a tutorial card opens an accessible modal (`Escape` / backdrop close) if `videoUrl` is configured, or displays a clear unavailable notice if not yet supplied.
- **Empty & Loading States**: Clean empty-state card with `"View all tutorials"` reset action when a category has 0 items; skeleton placeholder cards during async fetches if backed by a CMS/API later.

---

## 10. Responsive Implementation Plan

- **Desktop (`1024px+`)**: Centered Hero with large 3D video visual; single-row filter pills; 2-column × 2-row tutorial card grid; horizontal pagination bar; 4-column Footer.
- **Tablet (`768px–1023px`)**: Scaled Hero heading & illustration; wrapping filter pills; 2-column tutorial card grid with adjusted gaps; compact pagination.
- **Mobile (`<768px`)**: Single-column vertical stack across Hero, wrapping filter pills, 1-column tutorial cards, compact pagination (`Previous`, current/adjacent numbers, `Next`), and stacked Footer columns with `0` horizontal overflow.

---

## 11. Dependencies & Integration Points

- No new npm packages required.
- Integrates with `@/components/layout` (`Footer`, `FixedBottomCTA`), `@/components/ui` (`Container`), `@/lib/constants/routes` (`ROUTES`), and `lucide-react`.

---

## 12. Missing Assets & Blockers

1. **Hero Illustration**: Need the 3D white video player + pink play button + scrub bar + orange thumbs-up PNG from `Rocketscreen video Design.pdf`.
2. **Tutorial Thumbnails & Video URLs**: Need the 4 tutorial thumbnail assets (*Account Sign-up*, *Navigate Home Screen*, *Create a Channel*, *Upload Content*) and real video source URLs if playback is expected.
3. **Design Clarification Items**:
   - **Section Heading**: The PDF shows `"Explore Our Integrations"` above the category pills (likely carried over from the Integrations page template). Confirm whether to keep `"Explore Our Integrations"` or use `"Explore Video Tutorials"` / `"Video Tutorials"`.
   - **App Download Strip**: Confirm whether to keep the site-wide fixed `<FixedBottomCTA />` bar or render an inline strip below the Hero as depicted in the PDF.

---

## 13. Section-by-Section Implementation Sequence

1. **Step 1 — Route & Hero (`VideoTutorialsHero`)**: Create `/resources/video-tutorials` route + Hero section.
2. **Step 2 — Category Filters & Tutorial Grid (`TutorialDirectory`, `TutorialCard`)**: Implement filter pills and 2×2 tutorial grid.
3. **Step 3 — Pagination & Video Modal (`TutorialPagination`, `TutorialVideoModal`)**: Wire pagination controls and playback/modal behaviour.
4. **Step 4 — Navigation Wiring & Final Validation**: Update `ROUTES` and `/resources` / `Footer` links, run `type-check`, `lint`, `build`, and responsive visual checks.

---

## 14. Risks & Technical Considerations

- **No Video Hosting Backend**: Without real MP4/embed URLs, playback should gracefully handle missing `videoUrl` values rather than faking playback.
- **Thumbnail Aspect Ratio Consistency**: Enforce `aspect-ratio: 16 / 9` and `object-fit: cover` on thumbnail containers so cards align evenly regardless of source image dimensions.
- **Pagination Accessibility**: Ensure `aria-current="page"`, `aria-label` on Previous/Next/Page buttons, and visible `:focus-visible` states.
