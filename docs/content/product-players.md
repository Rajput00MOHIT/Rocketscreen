# Content Audit & Proposal: Players

- **Page URL:** `/product/players` (Live equivalent: `/playertypes`)
- **Objective & Target Audience:** Help IT admins, facilities managers, and office managers choose the right player hardware/software option per screen.

## Existing Content
- **Metadata:** `Digital Signage Players: Fire TV, Desktop & Smart TV | RocketScreens`
- **Hero:** Badge `Players`, H1 `Three ways to put RocketScreens on a screen`, description explaining Physical, Desktop, and WebTV options.
- **Showcase:** H2 `Which player is right for your screen?` with 3 rows:
  1. **Physical Player** (*Dedicated hardware* / *Best for always-on screens*)
  2. **Desktop Player** (*Uses a computer* / *Best when a PC is already by the screen*)
  3. **WebTV Player** (*No hardware* / *Best for a fast start on smart TVs*)

## Content Problems
- **Missing hardware minimums & OS list:** IT buyers need supported OS versions (Windows/macOS/Fire OS/Android TV) and minimum specs (referenced in live Terms as "specified on the Website").
- **Plan gating clarity:** Confirm exact footnote for `WebTV` availability on Professional+.

## Recommended Replacement
- Keep the current crisp hero and 3-row copy in `ThreePlayersHero.tsx` and `ThreePlayersShowcase.tsx`.
- Once verified by the product team, append exact supported OS / device minimums into the Physical Player and Desktop Player bullet lists (e.g., Android TV / Amazon Fire OS versions, Windows/macOS versions).

## Reason for Changes
- Preserves clean, buyer-focused framing ("Best for always-on screens") while closing the technical spec gap for IT evaluators without altering layout or CSS.

## Verified Product Facts
- Three player types exist in the product UI: Physical (Fire TV Stick / Android media player), Desktop app, and WebTV (smart TV or PC browser).
- Players cache content and continue playing offline (verify exact cache duration/alert behavior).

## Suggested CTA
- Primary (via `SimplifyManagementSection`): **Start Free Trial** (`/free-trial` / app signup) & **Explore Pricing** (`/pricing`).
