// Single source of truth for the public URL and core positioning copy.
// The site is served from lumixus-studio.com - canonical, OG and schema URLs
// must match it, or search engines are told to index a different domain.
export const SITE_URL = "https://lumixus-studio.com";

export const SITE_TITLE =
  "Lumixus Studio | Digital Growth Systems for B2B Service Businesses";

export const SITE_DESCRIPTION =
  "Lumixus builds digital growth systems for B2B service businesses: positioning, conversion-focused websites, content, SEO and lead follow-up that turn your digital presence into a consistent source of leads and customers.";

export const BOOKING_URL = "https://cal.com/lumixus-studio/30min";

/** PageLens, the free website audit. Takes the site to scan as ?url= */
export const PAGELENS_URL = "https://pagelens.lumixus-studio.com/";

// ── Business details (NAP) ──────────────────────────────────────────────────
// These must match the Google Business Profile character for character:
// Google cross-checks the name, phone and location on the website, in the
// structured data and on the profile. Leave a field empty rather than guess -
// empty fields are left out of the page and the schema.
export const BUSINESS = {
  name: "Lumixus Studio",
  legalName: "",
  founder: "Israel Chidera Edeh",
  foundingDate: "2022",
  email: "lumixusstudio@gmail.com",
  /** International format, e.g. "+234 800 000 0000" */
  telephone: "",
  /**
   * Fill streetAddress only if the profile shows a public address. If clients
   * don't visit you, set the profile up as a service-area business and keep
   * only city, region and country here.
   */
  address: {
    streetAddress: "",
    addressLocality: "",
    addressRegion: "",
    postalCode: "",
    addressCountry: "NG",
  },
  /** Where clients come from. Mirror the "Service areas" list on the profile. */
  areaServed: ["Nigeria", "Worldwide"],
  /**
   * Must match the profile's hours exactly. Example:
   * { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "17:00" }
   */
  openingHours: [] as { days: string[]; opens: string; closes: string }[],
  /** The profile's public URL ("Share profile" in Google), e.g. https://g.page/r/... */
  googleBusinessProfileUrl: "",
  sameAs: [
    "https://www.instagram.com/lumixus.studio/",
    "https://www.facebook.com/profile.php?id=61563258786419",
  ],
};

/** Appended to links from the Google Business Profile so GA4 shows GBP visits as their own source. */
export const GBP_UTM = "?utm_source=google&utm_medium=organic&utm_campaign=gbp";
