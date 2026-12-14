# Content Audit & Proposal: Contact Us

- **Page URL:** `/contact` (Live equivalent: `/contact`)
- **Objective & Target Audience:** Capture general sales, technical support, partnership, and career inquiries.

## Existing Content
- **Hero:** Badge `Contact us`, H1 `Talk to the RocketScreens team`, description promising reply within one business day (`info@rocketscreens.com`).
- **Form (`ContactForm.tsx`):** `How can we help?`, `First name *`, `Last name *`, `Work email *`, `Mobile phone number`, `Company name`, `Best time to call`, `What can we help you with today?`, `Send message` button.

## Content Problems
- **Missing Topic routing:** No dropdown to distinguish *Sales & pricing*, *Technical support*, *Partnerships*, or *Other*.
- **Inconsistent office address across live site:** Live contact page shows McKinney, TX; footer shows Frisco, TX 75033; live FAQ shows Addison, TX; live pricing shows Moss Grove Dr., Frisco.
- **Form posts to `/contact` API:** Confirm backend endpoint (`env.apiBaseUrl/contact`) is live in production.

## Recommended Replacement
- Keep current hero and form labels.
- Pending functional approval: replace `Best time to call` (optional) or add a **Topic** select field (*Sales & pricing*, *Technical support*, *Partnerships*, *Careers*, *Other*), and display the single verified office address + Support Portal link below the form.

## Reason for Changes
- Routes inquiries to the right team faster and ensures consistent Name/Address/Phone (NAP) trust signals.

## Verified Product Facts
- Contact email: `info@rocketscreens.com`; Footer entity: `RocketScreens Solutions, LLC`, `Frisco, TX 75033`.

## Suggested CTA
- **Send message** (primary submit); secondary link to **Support Portal** (`/support`) for existing customers.
