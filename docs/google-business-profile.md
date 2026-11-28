# Google Business Profile playbook: Lumixus Studio

Google ranks the profile on three things: **relevance** (categories, services, description), **distance** (location or service area), and **prominence** (reviews, links, activity). The website changes cover the parts the site controls. Everything below has to be done inside the profile at business.google.com.

## 1. Website side (done in code)

- `ProfessionalService` structured data built from one config, `BUSINESS` in `app/lib/site.ts`. Name, phone, address, hours and the profile URL appear in the schema and the footer only once you fill them in.
- Fixed `robots.txt` and `sitemap.xml`. Leftover files in `/public` were pointing Google at the wrong domain (`lumixus.studio`) and blocking `/_next/`.
- Added the missing `og-image.png`, also used as the schema image.
- Added `GBP_UTM` in `app/lib/site.ts` so profile traffic shows up as its own source in GA4.

**Fill in these fields** in `app/lib/site.ts` to match the profile exactly:

| Field | Example | Why |
|---|---|---|
| `telephone` | `+234 803 000 0000` | Must match the profile character for character |
| `address.addressLocality` / `addressRegion` | `Lagos` / `Lagos` | Location signal; street address only if it's public on the profile |
| `openingHours` | Mon–Fri 09:00–17:00 | Must match the profile's hours |
| `googleBusinessProfileUrl` | `https://g.page/r/...` | Links the website entity to the profile |

## 2. Profile settings

**Business name:** `Lumixus Studio`, exactly. Adding keywords ("Lumixus Studio – Web Design Lagos") breaks Google's guidelines and can get the profile suspended.

**Categories:**
- Primary: **Marketing agency**
- Secondary: **Internet marketing service**, **Website designer**, **Marketing consultant**

The primary category carries the most weight. Don't add categories for work you don't sell.

**Location:** if clients don't visit an office, set it up as a **service-area business** and hide the street address. Add the cities or regions you actually serve, up to 20.

**Hours:** your real reply hours. They must match `openingHours` in the site config.

**Website button:** `https://lumixus-studio.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`

**Appointment link:** `https://cal.com/lumixus-studio/30min?utm_source=google&utm_medium=organic&utm_campaign=gbp`

### Description (749 characters max)

> Lumixus Studio builds digital growth systems for B2B service businesses: consultancies, agencies and professional and business services firms that want their digital presence to bring in qualified enquiries, not just traffic. We combine positioning and messaging, conversion-focused website design and development, SEO, and lead follow-up automation into one system, then report on what matters: enquiries, booked calls and proposals. Work usually starts with a free 30-minute pipeline review or a Pipeline Audit. Founded in 2022 by Israel Chidera Edeh, a software engineer and digital marketer. See client case studies and a free 30-point digital presence checklist at lumixus-studio.com.

### Services (add each one with its description)

| Service | Description |
|---|---|
| Pipeline Audit | A 1–2 week review of your positioning, website, content and enquiry handling, with a prioritised action plan. Fee credited toward a full build. |
| Client Acquisition System | A fixed-scope 4–8 week build: messaging, conversion-focused website, case-study pages, qualifying enquiry form, CRM, tracking and follow-up automation. |
| Pipeline Growth Retainer | Monthly SEO, authority content and email nurture, reported against qualified enquiries, calls and proposals. |
| Website design & development | Conversion-focused websites for B2B service businesses, built in Next.js or WordPress. |
| SEO for service businesses | Technical SEO, service-page optimisation and content that targets what your buyers search for. |
| Marketing automation | Lead capture, CRM integration and automated follow-up so enquiries don't go cold. |

## 3. Photos

Add real images only. Stock photos add nothing and can be removed by Google.
- Logo: `public/logo-blue.png`
- Cover: `public/og-image.png`
- A photo of you, the founder. Profiles with a real face get more trust.
- 6–10 project screenshots from `public/` and `public/work/`, one per case study.
- Add 1–2 new photos each month. Profile activity is a ranking signal.

## 4. Reviews: the biggest lever

1. **Ask every past client who has spoken well of you**, starting with the ones already quoted on the site: Najec FMCG, Ayuda Content and Connectivia, then CLWCF, Scris and Chris Global.
2. Send the direct review link (Profile → "Ask for reviews") with a short message:

   > Hi [Name], thank you again for working with us on [project]. If you're happy with how it went, would you leave a short Google review? It makes a real difference to a small studio. It only takes a minute: [link]. If it helps, mentioning what we worked on (e.g. your website or lead follow-up) is useful to people reading it.

3. Reply to every review within 48 hours, mentioning the service by name where it fits naturally.
4. Never offer incentives or ask only happy clients through a filter ("review gating"). Both break Google's rules.
5. Target: 10+ reviews in the first 90 days, then at least one new review a month (this is also item v3 on the checklist).

## 5. Posts (one a week)

Posts keep the profile active and give buyers a reason to click. Each one links to a page with the GBP UTM tags.

| Week | Post | Link |
|---|---|---|
| 1 | Free 30-point B2B Digital Presence Checklist | `/checklist` |
| 2 | Case study: Najec FMCG, from a consumer snack page to a B2B supplier site | `/work/najec-fmcg` |
| 3 | Case study: WeRunAm, building trust into a quote-first errand and logistics platform | `/work/werunam` |
| 4 | Case study: CLWCF, fixing a broken first impression for a children's cancer charity | `/work/clwcf` |
| 5+ | One tip from a checklist area, plus "Book a free pipeline review" | `/checklist` or booking link |

## 6. Consistency checklist (NAP)

Make the name, phone, website and location identical on all of these:
- [ ] Google Business Profile
- [ ] Website footer and schema (`BUSINESS` in `app/lib/site.ts`)
- [ ] Instagram and Facebook bio and contact info
- [ ] LinkedIn company page (create one if it doesn't exist; add its URL to `BUSINESS.sameAs`)
- [ ] Clutch, GoodFirms or DesignRush listings, if you create them (these also earn backlinks)

## 7. Measure monthly

- GA4: sessions and `generate_lead` events where source is `google` and campaign is `gbp`
- Profile Performance tab: searches, calls, website clicks, bookings
- Record each month's figures next to your other pipeline metrics so you can see whether the profile brings in enquiries, not just views.
