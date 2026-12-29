# CICAN RENTALS — QA Test Plan

**Status:** Test plan prepared; browser execution not yet verified.  
**Target:** https://cicangeorgealin.github.io/cican-rentals/  
**Baseline reviewed:** `main` commit `16ce3fbb4c01822717d1781c6aea2e558719b472` (29 December 2026).

This document separates code-level review from tests that require a real browser. A test must not be marked passed until it has actually been run and its result recorded.

## 1. Deployment verification

- [x] GitHub Pages deployment workflow for baseline commit completed successfully.
- [x] Build artifact upload completed successfully.
- [ ] Open the published site in a desktop browser and confirm the latest commit is visible.
- [ ] Open the published site on a mobile browser and confirm the latest commit is visible.
- [ ] Confirm privacy and terms pages load from the published domain.

## 2. Search form — functional browser tests

- [ ] Submit with an empty pick-up location; confirm a clear, accessible validation message appears.
- [ ] Submit with an empty pick-up date or return date; confirm a clear validation message appears.
- [ ] Enable “Return to a different location”; confirm the return-location field appears and becomes required.
- [ ] Disable “Return to a different location”; confirm the return field hides and its value is cleared.
- [ ] Select a pick-up date later than the current date; confirm an earlier return date cannot be selected.
- [ ] Select the same pick-up and return date with a return time equal to or earlier than pick-up; confirm submission is blocked with an understandable message.
- [ ] Select different dates; confirm a valid journey summary is displayed.
- [ ] Confirm the summary includes search mode, pick-up, optional return location, dates, times, driver-age category and vehicle preference.
- [ ] Test each vehicle preference and confirm the selected value appears in the summary.
- [ ] Confirm the page clearly states that live partner inventory is not connected and does not display invented prices or availability.

## 3. Search modes and location suggestions

Run each check for Rent a Car, Airport Rentals, Popular Destinations, and Deals & Offers.

- [ ] Tab selection updates the active visual state and `aria-pressed`.
- [ ] Location suggestions change to the selected mode.
- [ ] If a separate return location is enabled, its suggestions also update after changing mode.
- [ ] Search summary identifies the selected mode accurately.
- [ ] Verify the interface does not imply that changing tabs connects to separate live services.

## 4. Responsive layout

Test at representative viewport widths of 360px, 390px, 768px, 1024px and 1440px.

- [ ] No horizontal page overflow.
- [ ] Brand, navigation and hero heading remain legible.
- [ ] Mobile menu opens, updates `aria-expanded`, navigates to the selected section and closes.
- [ ] Search fields and submit button remain visible and usable.
- [ ] Results summary wraps without clipping.
- [ ] Footer links remain accessible.

## 5. Accessibility and keyboard

- [ ] Navigate the entire page using only the keyboard.
- [ ] Confirm visible focus indicators on links, tabs, inputs, selects and buttons.
- [ ] Confirm labels activate/focus their associated controls.
- [ ] Confirm mobile menu state is announced correctly by assistive technology.
- [ ] Confirm the search results announcement is announced through the live region.
- [ ] Check text/background contrast and browser zoom at 200%.
- [ ] Check reduced-motion preferences; smooth scrolling should not impede users who request reduced motion.

## 6. Legal and trust checks

- [x] Privacy and terms pages identify themselves as working drafts.
- [x] Privacy draft describes the current browser-only search-summary processing and identifies future third-party integration review as outstanding.
- [x] Terms draft says CICAN RENTALS does not accept or confirm reservations or take payments in the current prototype.
- [ ] Confirm operator legal identity and contact details before launch.
- [ ] Confirm actual hosting, analytics, cookies, affiliate and partner data flows before launch.
- [ ] Obtain appropriate legal review and confirm applicable governing law before launch.
- [ ] Add a suitable consent mechanism before enabling any non-essential cookies or tracking that requires consent.

## 7. Partner integration — not yet testable

These checks remain blocked until a rental partner has formally approved CICAN RENTALS and supplied an authorised integration method.

- [ ] Verify partner programme approval and Irish market eligibility.
- [ ] Verify authorised deep-link, widget or API specifications.
- [ ] Verify tracking attribution with a partner-approved test journey.
- [ ] Confirm live prices, taxes, deposits, insurance, mileage, fuel policy and availability are provider-sourced.
- [ ] Confirm referral and booking reporting can be reconciled with partner reporting.
- [ ] Test the complete outbound referral journey on desktop and mobile.

## 8. Current known limitations

- The current form prepares a client-side journey summary only.
- It does not retrieve live vehicle inventory, provider prices or availability.
- It does not create affiliate tracking links or reservations.
- Search tabs currently change the search mode and location suggestions; they do not represent separate connected services.
- Browser-based visual, keyboard and assistive-technology testing has not been completed in this review.

## Test record

Record each execution with date, browser/device, viewport, test ID, result (pass/fail/blocked), evidence and issue reference. Do not mark an unexecuted test as passed.
