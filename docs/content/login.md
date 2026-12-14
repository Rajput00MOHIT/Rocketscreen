# Content Audit & Proposal: Login (Sign In)

- **Page URL:** `/login` (Live app equivalent: `https://app.rocketscreens.com/login/`)
- **Objective & Target Audience:** Allow existing customers and trial users to sign in to RocketScreens.

## Existing Content
- **Metadata:** `Sign In | RocketScreens` with `robots: { index: false, follow: true }`.
- **Modal (`LoginModal` / `LoginForm` / `SocialLogin`):** `Work email` (`you@company.com`), `Password`, `Keep me logged in`, `Forgot password?`, `Sign in`, `Continue with Google`, `Continue with Apple`, `Create account`.

## Content Problems
- **Unconfigured backend & broken links:** `LoginForm` posts to `/api/auth/login` (no route exists in repo), `Create account` links to `/free-trial` (route does not exist in `src/app/`), and `SocialLogin` buttons are unconfigured.
- **Duplicate homepage in background DOM:** `src/app/login/page.tsx` renders the entire blurred homepage behind the modal (`aria-hidden="true"` does not hide it from crawlers; `noindex` mitigates indexing, but redirecting to `app.rocketscreens.com` is cleaner).

## Recommended Replacement
- **Recommended:** Redirect `/login` (and navbar Login link) directly to `https://app.rocketscreens.com/login/` and `/free-trial` to `https://app.rocketscreens.com/signup` once auth URLs are confirmed (`V-25`).
- **If keeping modal:** Hide unconfigured Google/Apple buttons unless OAuth is active, wire `Forgot your password?` to the app reset URL, and wire `Start a free trial` to `https://app.rocketscreens.com/signup`.

## Reason for Changes
- Prevents users from hitting a dead auth endpoint or 404 `/free-trial` link and avoids security/SEO duplication.

## Verified Product Facts
- Live marketing site delegates login and signup to `app.rocketscreens.com`.

## Suggested CTA
- **Sign in** (primary); **Start a free trial** (`https://app.rocketscreens.com/signup`).
