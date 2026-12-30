# CICAN RENTALS

**Independent car-rental discovery and affiliate platform for Ireland and Europe.**

## Current status

The website is a front-end prototype. It currently includes a booking-first landing page, four search modes (car, airport, destinations and deals), location suggestions, date/time validation, an exact driver-age field, a copyable trip-summary hand-off, mobile navigation and an affiliate disclosure.

**Not connected yet:** live vehicle inventory, provider prices, availability, a dynamic DiscoverCars search hand-off, booking widgets, Search API or reservations. The current hand-off copies the customer's search summary and opens the approved general affiliate URL; the customer must re-enter the details on DiscoverCars. The site must never invent prices, offers, availability, ratings or partner approval.

## Brand and design

- Official brand: **CICAN RENTALS**
- Repository: https://github.com/CicanGeorgeAlin/cican-rentals
- Design direction: red, white and black; booking-first; mobile-responsive; original CICAN identity and implementation.
- The website header uses the text brand **CICAN RENTALS**, not a graphic logo. The SVG artwork in `assets/cican-rentals-logo.svg` is a retained brand asset and is not currently used in the header or footer.
- `cican-mark.svg` is used as the browser favicon.
- Avis and other rental sites are usability references only. CICAN RENTALS is independent and is not affiliated with or endorsed by them unless a formal agreement establishes that relationship.

## GitHub Pages

The GitHub Actions Pages deployment workflow is configured in `.github/workflows/pages.yml`. The latest website commit `6a889167bc4ce6023a7604e79cf4b79e9b7aa00f` completed both deployment workflows successfully.

Published site: https://cicangeorgealin.github.io/cican-rentals/

## Affiliate integration rules

Apply to partner programmes and obtain approval before using their links, widgets, APIs, logos or creative assets. Check regional eligibility and current terms. Integrations must use approved tracking methods, show genuine provider-supplied offers and explain that the rental agreement is with the provider.

**Active affiliate account:** DiscoverCars.com has approved the CICAN affiliate account (affiliate ID `cican`). The general approved tracking link is `https://www.discovercars.com/?a_aid=cican`. The homepage now provides a clearly disclosed outbound hand-off after a visitor prepares a search. It does not claim to transfer search fields or show live DiscoverCars inventory. See `DISCOVERCARS-ACTIVATION.md` for the activation evidence, restrictions and remaining checks.

## Development priorities

1. Complete functional and responsive QA for all four search modes, date/time validation, location suggestions, mobile navigation and accessibility on mobile and desktop.
2. Confirm affiliate programme eligibility and written approval for the first partner.
3. Integrate the first approved partner's authorised link, widget or API.
4. Build live offer cards and filters from provider data.
5. Add analytics and consent controls only after the actual services and legal requirements are known.
6. Test the full referral-to-booking journey.

## Publisher identity and contact

- Public About page: `about.html`
- Public Contact page: `contact.html`
- Public contact email: `george.cican@gmail.com` (published with the founder's approval).
- The public email is a contact route, not a substitute for confirming the operator's full legal identity and legal obligations.

## Legal pages

`privacy.html` and `terms.html` are working drafts. Confirm the operator's legal identity, contact details, hosting/data flows and actual partner integrations, then obtain appropriate review before commercial launch.

**Development rule: verify before publishing.** Do not claim partner approval, legal compliance, live availability or successful deployment without evidence.
