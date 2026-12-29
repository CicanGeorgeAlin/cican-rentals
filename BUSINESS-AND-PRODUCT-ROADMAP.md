# CICAN RENTALS — Business & Product Roadmap

**Positioning:** Independent car-rental discovery and affiliate platform, starting with Ireland and selected European destinations.

**Brand promise:** Help people find and understand suitable rental-car options before they book with a rental provider.

## Strategic decision

CICAN RENTALS is a focused car-rental business. It is not a general affiliate-product search engine and it is not a travel super-app.

Keep CICAN RENTALS fully separate from CICAN Discounts:
- Separate repositories, websites, branding, offer data and partner integrations.
- Do not import CICAN Discounts' shopping catalogue or universal offer engine.
- Do not redirect the CICAN RENTALS product strategy towards unrelated retail categories.

## Customer and initial market

### Primary customer groups
1. Visitors arriving at Irish airports who need a rental car.
2. People living in Ireland planning weekend trips and holidays.
3. Visitors planning self-drive trips in Ireland.
4. Travellers renting cars at selected European airports and city locations.

### Initial geographic focus
- Ireland first: Dublin Airport and other major Irish pickup markets, subject to provider coverage.
- Add selected European destinations only when partner coverage and demand are verified.

### Customer problem
Rental customers need to compare more than a headline daily price. They need clear information about:
- Total price and rental duration.
- Pickup and return location.
- Vehicle category and transmission, where supplied.
- Deposit and payment requirements.
- Insurance/excess and optional cover.
- Fuel policy, mileage and cross-border restrictions.
- Driver age and licence requirements.
- Cancellation and change conditions.

CICAN RENTALS should explain these terms clearly and send customers to the provider to confirm availability and complete the booking.

## Product promise and boundaries

The first product is a reliable search and comparison journey, not a proprietary booking or fleet-management system.

- Use a partner's approved search widget, deep link, white-label solution or API.
- Display live prices and availability only when supplied by an authorised live integration.
- Clearly timestamp or label provider-supplied results where appropriate.
- If live inventory is not connected, collect search intent and direct users to an approved provider search page; do not show fabricated results.
- The rental agreement, vehicle fulfilment and booking support remain with the rental provider unless a future written agreement says otherwise.
- Disclose affiliate relationships clearly.

## MVP scope

### Must have
1. Mobile-first search: pickup, return, dates, times, different return location and driver age.
2. Input validation and helpful location suggestions.
3. One approved partner journey, initially through a tracked deep link or official widget.
4. Results presentation based on actual partner data only.
5. Clear rental-condition explanations and provider attribution.
6. Privacy, cookie/consent and affiliate disclosures appropriate to the actual integrations.
7. Basic analytics for search submissions, partner click-outs and confirmed conversions when the partner reports them.

### Not in MVP
- Building our own global vehicle inventory.
- Integrating several complex APIs at once.
- Accepting payments or managing rental reservations ourselves.
- Inventing prices, discounts, ratings, availability or savings.
- A general shopping catalogue, flights, hotels or unrelated affiliate categories.
- Automated publishing of unreviewed partner content.

## Partner and integration strategy

1. Audit existing partner enquiries and accounts, including Avis-related discussions and any other rental programme applications. Record the actual status; an enquiry or application is not approval.
2. Select one first provider based on Ireland coverage, customer relevance, approval status, tracking, data quality, total-price transparency, API/widget documentation and support.
3. Prefer the least complex approved integration that delivers a useful customer journey:
   - Stage A: approved tracked deep link.
   - Stage B: approved search widget or white-label booking flow.
   - Stage C: API only when it materially improves the experience and access is granted.
4. Add a second provider only after the first customer journey is tested and measurable.
5. Never scrape or reuse provider inventory, images, logos or terms without permission.

## Social acquisition and content

Social media should bring a focused audience to useful rental advice, not just advertise links.

Content pillars:
- Ireland airport rental explainers.
- Rental deposits, excess, insurance and fuel policies.
- Manual versus automatic and vehicle category guidance.
- Real, dated provider comparisons when supported by evidence.
- Ireland self-drive itineraries and practical pickup tips.
- Common booking mistakes and questions to ask before paying.

Channel roles:
- TikTok and Instagram Reels: short discovery-led explainers.
- YouTube: detailed airport and rental-condition guides.
- Website: searchable evergreen guides and the rental search journey.

Editorial rules:
- Date-stamp comparisons and identify the provider/source.
- State the search dates, location, vehicle category and conditions behind any price comparison.
- Never promise the cheapest price or guaranteed savings without evidence.
- Disclose affiliate links near the relevant call to action.
- Do not imply that CICAN operates or owns rental fleets.

## Measurement

Track:
- Qualified visits by country and source.
- Search form starts and valid search submissions.
- Partner click-out rate.
- Reported bookings and commission, where partner reporting is available.
- Content views that lead to searches.
- Search failures and locations with poor partner coverage.

Do not use page views alone as proof of business traction. Review customer intent, click-outs and partner-reported outcomes.

## Delivery milestones

### Milestone 1 — Strategy and baseline (current)
- Confirm focused car-rental positioning.
- Audit the existing website and repository.
- Document the MVP and integration decision criteria.
- Preserve separation from CICAN Discounts.

### Milestone 2 — Customer journey and website QA
- Test search modes, date/time validation, autocomplete, mobile layout and accessibility.
- Remove or revise unsupported claims such as guaranteed support or trusted partners unless evidence supports them.
- Make the no-live-inventory state honest and useful.
- Verify legal-page wording against actual data flows and operator details.

### Milestone 3 — First partner activation
- Confirm programme approval and promotional/traffic permissions.
- Obtain authorised tracking links, widget or API credentials through the partner.
- Test one real search-to-provider journey and attribution.

### Milestone 4 — Launch and audience test
- Publish a small set of Ireland-focused rental guides.
- Run a consistent social content experiment.
- Measure qualified searches and partner click-outs.

### Milestone 5 — Expand carefully
- Add another rental supplier or destination only when coverage gaps or measured demand justify it.
- Consider API integration only when it solves a demonstrated customer problem.

## Definition of a credible launch

CICAN RENTALS is not considered a live comparison service until at least one approved provider integration returns genuine provider-backed results or a working authorised search hand-off, affiliate tracking is tested, disclosures are visible, and the customer journey has been checked end to end.

**Operating principle: Focus first. Verify every claim. Integrate only what customers need.**
