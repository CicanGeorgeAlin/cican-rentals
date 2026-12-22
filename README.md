# CICAN RENTALS

**Independent car-rental discovery and affiliate platform for Ireland and Europe.**

## Current status

The website is a front-end prototype. It currently includes a responsive booking-first landing page, the four search modes (car, airport, destinations and deals), location autocomplete suggestions, date/time validation, a search-summary panel, mobile navigation and an affiliate disclosure.

**Not connected yet:** live vehicle inventory, provider prices, availability, affiliate tracking links, booking widgets or reservations. The site must never invent prices, offers, availability, ratings or partner approval.

## Brand and design

- Official brand: **CICAN RENTALS**
- Repository: https://github.com/CicanGeorgeAlin/cican-rentals
- Design direction: red, white and black; booking-first; mobile responsive; original CICAN identity and implementation.
- Primary brand artwork: `assets/cican-rentals-logo.svg`; the website header and footer use this scalable logo asset.
- Avis and other rental sites are usability references only. CICAN RENTALS is independent and is not affiliated with or endorsed by them unless a formal agreement establishes that relationship.

## GitHub Pages

A deployment workflow is included at `.github/workflows/pages.yml`.

1. Open repository **Settings → Pages**.
2. Select **GitHub Actions** as the build and deployment source if it is not already selected.
3. Check **Actions** for a successful Pages deployment.
4. Verify the published site at https://cicangeorgealin.github.io/cican-rentals/

A workflow file does not prove that Pages is enabled or that deployment succeeded.

## Affiliate integration rules

Apply to partner programmes and obtain approval before using their links, widgets, APIs, logos or creative assets. Check regional eligibility and current terms. Integrations must use approved tracking methods, show genuine provider-supplied offers and explain that the rental agreement is with the provider.

## Development priorities

1. Enable and verify Pages.
2. Test all four search modes, date/time validation, autocomplete and accessibility on mobile and desktop.
3. Confirm affiliate programme eligibility and approval.
4. Integrate the first approved partner's authorised link, widget or API.
5. Build live offer cards and filters from provider data.
6. Add analytics and consent controls only after the actual services and legal requirements are known.
7. Test the full referral-to-booking journey.

## Legal pages

`privacy.html` and `terms.html` are working drafts. Confirm the operator's legal identity, contact details, hosting/data flows and actual partner integrations, then obtain appropriate review before commercial launch.

**Development rule: verify before publishing.** Do not claim partner approval, legal compliance, live availability or successful deployment without evidence.
