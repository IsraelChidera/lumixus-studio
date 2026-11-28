export type Outcome = "convert" | "authority" | "modernize"

/**
 * Where a result comes from. Only the first three are shown publicly:
 * - "public":          anyone can check it today (the live site, an archived page)
 * - "client-reported": the client shared it from their own data
 * - "our-records":     a delivery fact from our own project records
 * - "unconfirmed":     we hold the claim but have no evidence on file - hidden
 *                      from every page until it is confirmed and re-labelled
 */
export type Evidence = "public" | "client-reported" | "our-records" | "unconfirmed"

export type Result = {
  /** Short headline value, e.g. "+58%" or "Live" */
  value: string
  label: string
  source: Evidence
}

export const EVIDENCE_LABEL: Record<Exclude<Evidence, "unconfirmed">, string> = {
  public: "Publicly verifiable",
  "client-reported": "Client-reported",
  "our-records": "From our project records",
}

export const visibleResults = (results: Result[]) => results.filter((r) => r.source !== "unconfirmed")

/** One side of a before/after comparison. No image = a placeholder panel. */
export type Snapshot = {
  image?: string
  /** "contain" for device mockups that must not be cropped */
  fit?: "cover" | "contain"
  /** What the reader should notice in this state */
  caption: string
  /** Shown in the empty panel when there's neither an image nor an excerpt */
  placeholder?: string
  /** Key lines from that version of the site, shown when there's no image */
  excerpt?: string[]
  /** Where the "before" evidence can be checked, e.g. a Wayback Machine capture */
  sourceUrl?: string
  sourceLabel?: string
}

/** The long-form story behind the flagship case studies. */
export type CaseStudy = {
  /** Two or three sentences a busy buyer can read instead of the whole page */
  summary: string
  facts: { label: string; value: string }[]
  before: Snapshot
  after: Snapshot
  startingPoint: string[]
  objectives: string[]
  strategy: { title: string; body: string }[]
  execution: { title: string; body: string; items?: string[] }[]
  /** How to read the results: period, source, and what else influenced them */
  measurement: string
  lessons: { title: string; body: string }[]
  quote?: { text: string; name: string; role: string }
  /** The offer this story is evidence for, and the CTA line that goes with it */
  offer: string
  ctaLine: string
}

export type Project = {
  slug: string
  name: string
  link?: string
  /** "offline" = the client's domain no longer resolves; link to `archiveUrl` instead */
  liveStatus?: "live" | "offline"
  archiveUrl?: string
  tagline: string
  image?: string
  /** Brand asset / screenshot gallery - shown as a carousel on detail page and panel */
  gallery?: string[]
  tags: string[]
  /** Business outcome this case study is the strongest evidence for - drives homepage grouping */
  outcome: Outcome
  problem: string
  /** What the audit/discovery phase surfaced - the bridge between the problem and what we built */
  discovery: string[]
  scope: string[]
  features: string[]
  stack: string[]
  process: string
  results: Result[]
  relatedSlugs: string[]
  /** Showcase fields used by the homepage Selected Work section */
  sector: string
  /** The single most persuasive line for the homepage */
  highlight: string
  /** Where the highlight comes from, shown beside it */
  highlightSource: string
  /** Soft brand tint for the showcase panel */
  tint: string
  /** "client" work, or a product Lumixus built and runs in-house */
  kind: "client" | "in-house"
  /** "mockup" images already include device frames; "screenshot" images get a browser frame */
  imageStyle?: "mockup" | "screenshot"
  /** Long-form case study; any project that has one gets the detailed page */
  caseStudy?: CaseStudy
  /** One of the three projects that lead the homepage and the /work page */
  flagship?: boolean
}

export const projects: Project[] = [
  // Homepage order = the order below. The three marked `flagship` lead the
  // homepage and the /work page.

  {
    slug: "najec-fmcg",
    flagship: true,
    name: "Najec FMCG",
    link: "https://najecfmcg.com/",
    // najecfmcg.com stopped resolving (checked Nov 2026).
    liveStatus: "offline",
    archiveUrl: "https://web.archive.org/web/20251109100119/https://najecfmcg.com/",
    tagline: "From a consumer snack page to a B2B supply partner retailers can trust",
    image: "/najec-fmcg.png",
    gallery: ["/najec-fmcg.png", "/najec.png"],
    tags: ["Branding", "Web Design", "Social Media"],
    outcome: "modernize",
    problem:
      "Najec FMCG had strong distribution relationships but no consistent brand voice - their social media was scattered and their website didn't communicate the breadth of their product range.",
    discovery: [
      "Strong distribution relationships weren't matched by a consistent brand voice anywhere online",
      "Scattered social media made the brand look smaller and less reliable than its real distribution footprint",
      "The website understated the actual breadth of the product catalogue, undercutting retail partner confidence",
    ],
    scope: ["Brand Guidelines", "Web Design", "Social Media Templates", "Content Strategy"],
    features: [
      "Product catalogue website",
      "Full brand guidelines document",
      "50+ social media templates",
      "Content strategy framework",
      "Distributor partner portal design",
    ],
    stack: ["Figma", "WordPress", "Canva Pro"],
    process:
      "Built the brand around their core value - reliability at scale. Every touchpoint was designed to reinforce trust with both retail partners and end consumers.",
    results: [
      { value: "−40%", label: "Time to onboard a new retail partner", source: "client-reported" },
      { value: "+220%", label: "Social media engagement", source: "unconfirmed" },
      { value: "2", label: "Industry trade shows where the brand was recognised", source: "unconfirmed" },
    ],
    relatedSlugs: ["clwcf", "werunam"],
    sector: "FMCG distribution",
    highlight: "Retail partner onboarding time down 40%",
    highlightSource: "Client-reported",
    tint: "#ebe8fa",
    kind: "client",
    imageStyle: "mockup",
    caseStudy: {
      summary:
        "Najec FMCG imports and distributes food, beverage, personal-care and household goods to businesses. Their old website spoke to snack shoppers, not to the retailers and wholesale buyers who actually pay the bills. We repositioned the brand around reliability at scale, rebuilt the site as a B2B catalogue with a quote request on every screen, and gave the team a brand and content system to keep it consistent. Najec reports that onboarding a new retail partner now takes 40% less time.",
      facts: [
        { label: "Client", value: "Najec FMCG" },
        { label: "Industry", value: "FMCG import, wholesale and retail distribution" },
        { label: "Buyers", value: "Retailers, supermarkets and businesses buying wholesale" },
        { label: "Engagement", value: "Brand guidelines, website, social templates, content strategy" },
      ],
      before: {
        caption:
          "A three-page site with a consumer headline. A retail buyer couldn't see the range, the scale, or any way to ask for a quote.",
        excerpt: [
          "Get your Confectionery anywhere, anytime !",
          "Home · About Us · Contacts",
          "Foods · Beverages · personnal Care",
        ],
        sourceUrl: "https://web.archive.org/web/20240416042233/https://najecfmcg.com/",
        sourceLabel: "Wayback Machine capture, April 2024",
      },
      after: {
        image: "/najec-fmcg.png",
        fit: "contain",
        caption:
          "Written for business buyers: \"The Best FMCG Products for Your Business\", with categories, a Why Us section, FAQs and \"Request a Quote\" in the header and the hero.",
        excerpt: [
          "The Best FMCG Products for Your Business",
          "Supplying Quality Products, Always on Time",
          "About · Why us? · Categories · FAQs · Request A Quote",
        ],
        sourceUrl: "https://web.archive.org/web/20251109100119/https://najecfmcg.com/",
        sourceLabel: "Wayback Machine capture, November 2025",
      },
      startingPoint: [
        "The homepage headline was \"Get your Confectionery anywhere, anytime !\", which speaks to a shopper buying sweets, not to a store owner choosing a supplier.",
        "There were only three pages (Home, About Us, Contacts), and the product range was reduced to three icon links, one of them misspelled (\"personnal Care\").",
        "The only way to start a conversation was a general contact block. Retail buyers had no quote request and no way to tell what Najec could supply.",
        "Social media was inconsistent in look and voice, so the brand looked smaller online than its real distribution footprint.",
      ],
      objectives: [
        "Reposition the website for the business buyer: retailers, supermarkets and wholesale customers.",
        "Show the breadth of the catalogue so a buyer can see quickly whether Najec covers what they stock.",
        "Make \"Request a Quote\" the main action, available from every screen.",
        "Give the team a brand and content system so every channel looks like the same, reliable company.",
      ],
      strategy: [
        {
          title: "Change who the site talks to",
          body: "Retailers choose a supplier on reliability, range and terms, not on snack cravings. The new message leads with supply: quality products, delivered on time, for your business.",
        },
        {
          title: "Reliability at scale as the brand idea",
          body: "Every touchpoint, from the website to social templates, was built to reinforce one idea: Najec turns up with the right stock, every time.",
        },
        {
          title: "Quote-first conversion",
          body: "B2B buyers want a price before a conversation. \"Request a Quote\" sits in the header and the hero, so asking for terms is never more than one click away.",
        },
        {
          title: "Make consistency easy",
          body: "Instead of designing every post from scratch, the team got brand guidelines and a template library, so staying on-brand takes less effort than going off it.",
        },
      ],
      execution: [
        {
          title: "Brand guidelines",
          body: "A full brand guidelines document, so every channel looks and sounds like the same company to retail partners and end consumers.",
        },
        {
          title: "Catalogue website",
          body: "A B2B product catalogue organised by category, with About, Why Us and FAQ sections answering a buyer's questions before they ask.",
          items: ["Product categories", "Why Us and FAQ sections", "Request a Quote in the header and hero"],
        },
        {
          title: "Social and content system",
          body: "More than 50 branded social templates and a content strategy framework, so posts are consistent no matter who on the team creates them.",
        },
        {
          title: "Distributor partner portal design",
          body: "Interface design for a partner portal to make it easier to bring on new retail partners.",
        },
      ],
      measurement:
        "Najec reported the 40% reduction from their own onboarding records. Onboarding speed is rarely down to one thing, so we treat it as a result the brand system and catalogue contributed to, alongside the team's own work. We hold further figures (social engagement, trade-show recognition) that we will publish once they are documented.",
      lessons: [
        {
          title: "The audience was the problem, not the design",
          body: "The old site wasn't broken. It was talking to the wrong person, and changing who it addressed changed everything that followed.",
        },
        {
          title: "B2B buyers want terms first",
          body: "Putting the quote request in the header and the hero matched how wholesale buyers actually start a conversation.",
        },
        {
          title: "Systems outlast one-off designs",
          body: "Templates and guidelines kept the brand consistent long after launch, without Lumixus needing to touch every post.",
        },
      ],
      quote: {
        text: "Partnering with Lumixus Studio was one of the best decisions we made. Fast, user-friendly, and now a real asset to our growth. Real business understanding, real results.",
        name: "Mr. Nebolisa",
        role: "Managing Director, NAJEC FMCG",
      },
      offer: "Client Acquisition System",
      ctaLine: "Does your website speak to the person who actually signs the order? Let's check.",
    },
  },
  {
    slug: "clwcf",
    flagship: true,
    name: "Children Living With Cancer Foundation",
    link: "https://clwcf-ngo.org/",
    liveStatus: "live",
    image: "/work/clwcf.jpg",
    tagline: "A donation-first website for a Lagos charity funding treatment for children with cancer",
    tags: ["Web Design", "Web Dev", "CRO"],
    outcome: "convert",
    problem:
      "CLWCF pays for treatment and medication for children with cancer, most of them from low-income families. Its website had to do two jobs at once: tell a hard story with dignity, and make it easy for someone moved by it to give or volunteer before they leave the page.",
    discovery: [
      "Visitors arrive moved but uncertain - they need to see exactly where their money goes before they give",
      "Giving had to work for supporters in Nigeria and abroad, with familiar, trusted payment",
      "Volunteering and awareness work (like the yearly walkathon) needed their own clear path, separate from donating",
    ],
    scope: ["Website Redesign", "UX & Copy Structure", "Donation Flow", "Volunteer Sign-up"],
    features: [
      "Donation-first hero with donate and volunteer actions above the fold",
      "Live appeal for hospital bills at LUTH, with amount raised and amount remaining",
      "Preset gift amounts (₦5,000 to ₦50,000) or a custom amount, paid through Paystack",
      "Impact figures, programmes and testimonials that show where support goes",
      "Volunteer sign-up and clear contact routes for the Lagos and London offices",
    ],
    stack: ["WordPress", "Elementor", "Paystack"],
    process:
      "The homepage is built around the moment a visitor decides to help. The hero states the hope plainly - childhood cancer is curable when caught early - and puts a real, current appeal beside it, so giving feels specific and urgent rather than abstract. Donate and volunteer are the first two actions on the page.",
    results: [
      { value: "Live", label: "Redesigned site live at clwcf-ngo.org", source: "public" },
      { value: "₦5k–50k", label: "Preset gifts or a custom amount, paid through Paystack", source: "public" },
      { value: "1st", label: "Donate and volunteer are the first two actions on the page", source: "public" },
    ],
    relatedSlugs: ["najec-fmcg", "werunam"],
    sector: "Nonprofit & child health",
    highlight: "Donation-first redesign with a live hospital-bill appeal",
    highlightSource: "Website redesign, 2026",
    tint: "#f4ecdf",
    kind: "client",
    caseStudy: {
      summary:
        "CLWCF pays for treatment for children with cancer, most from low-income families. Its old homepage showed a broken slider code where the main image should have been, and a hospital-bill appeal stuck at ₦0. We rebuilt it in 2026 around the moment a visitor decides to help: a clear statement of hope, a real appeal with live progress, and donate and volunteer as the first two actions, with Paystack giving that works for supporters in Nigeria and abroad.",
      facts: [
        { label: "Client", value: "Children Living With Cancer Foundation (CLWCF)" },
        { label: "Sector", value: "Nonprofit, child health" },
        { label: "Audience", value: "Donors and volunteers in Nigeria and abroad" },
        { label: "Engagement", value: "Website redesign, copy structure, donation flow, volunteer sign-up (2026)" },
      ],
      before: {
        caption:
          "The first thing visitors saw was raw shortcode where the main image should have been, and an appeal tracker that read ₦0 raised and ₦0 remaining.",
        excerpt: [
          "[rev_slider alias=\"home2slide\"]",
          "Help A Child With Hospital Bill",
          "Current Donation (N): 0 · Amount Remaining (N): 0",
        ],
        sourceUrl: "https://web.archive.org/web/20250401173956/https://clwcf-ngo.org/",
        sourceLabel: "Wayback Machine capture, April 2025",
      },
      after: {
        image: "/work/clwcf.jpg",
        caption:
          "A donation-first homepage: the hope stated plainly, a real hospital-bill appeal beside it, and Donate and Volunteer as the first two actions.",
        sourceUrl: "https://clwcf-ngo.org/",
        sourceLabel: "Live at clwcf-ngo.org",
      },
      startingPoint: [
        "The hero slider had stopped working, so the homepage showed the raw code \"[rev_slider alias=\"home2slide\"]\" at the very top of the page.",
        "The \"Help A Child With Hospital Bill\" appeal showed ₦0 raised and ₦0 remaining, which made a real, urgent need look inactive.",
        "Donate shared the top bar with a shop link and a ₦0.00 cart, and the main menu had seven items, so giving competed with everything else.",
        "Donors abroad and in Nigeria needed a payment route they already trusted, and volunteering needed a path of its own.",
      ],
      objectives: [
        "Make giving the clearest action on the homepage without making the story feel like a sales pitch.",
        "Show where the money goes, with a real appeal and visible progress.",
        "Take payments in a way supporters in Nigeria and abroad already trust.",
        "Give volunteers and awareness events their own route, separate from donating.",
      ],
      strategy: [
        {
          title: "Design for the moment someone decides to help",
          body: "Visitors arrive moved but unsure. The page states the hope first, that childhood cancer is curable when caught early, then gives them something specific to do about it.",
        },
        {
          title: "Specific beats abstract",
          body: "A live appeal for hospital bills at LUTH, showing amount raised and amount remaining, turns \"donate to a cause\" into \"help pay this bill\".",
        },
        {
          title: "Remove anything that competes with giving",
          body: "Donate and Volunteer are the first two actions on the page. The shop and other links stay available but no longer compete with the main ask.",
        },
        {
          title: "Trusted, familiar payment",
          body: "Paystack with preset amounts from ₦5,000 to ₦50,000, plus a custom amount, keeps giving quick and familiar.",
        },
      ],
      execution: [
        {
          title: "Copy and page structure",
          body: "We restructured the homepage as a single story: the hope, the current need, where support goes, and how to help.",
        },
        {
          title: "Donation flow",
          body: "Paystack donations with preset and custom amounts, linked to the live appeal tracker on the homepage.",
          items: ["Donation-first hero", "Live LUTH hospital-bill appeal", "Preset gifts ₦5,000–₦50,000 or a custom amount", "Paystack payments"],
        },
        {
          title: "Proof and programmes",
          body: "Impact figures, programmes and testimonials that show donors where their support goes.",
        },
        {
          title: "Volunteer and contact routes",
          body: "Volunteer sign-up and clear contact routes for the Lagos and London offices, kept separate from the donation path.",
        },
      ],
      measurement:
        "The redesign launched in 2026. Everything listed here can be checked on the live site. We haven't published donation or volunteer numbers since launch yet and will add them once the foundation shares a full period of data.",
      lessons: [
        {
          title: "Broken first impressions cost the most",
          body: "A visible error at the top of the page undermines trust faster than any design choice can build it.",
        },
        {
          title: "Make the need specific",
          body: "A real bill with live progress gives people a concrete reason to give today.",
        },
        {
          title: "One main action per audience",
          body: "Donors and volunteers each get a clear path, and neither is buried under shop links.",
        },
      ],
      offer: "Client Acquisition System",
      ctaLine: "Is your website's first impression costing you enquiries? We'll show you where.",
    },
  },
  {
    slug: "werunam",
    flagship: true,
    name: "WeRunAm",
    link: "https://werunam.com/",
    liveStatus: "live",
    tagline: "An errand, sourcing and logistics platform for Lagos and the diaspora",
    tags: ["Web Design", "Web Dev", "Branding"],
    outcome: "convert",
    problem:
      "Busy professionals, families, businesses and Nigerians abroad needed someone they could trust to source goods, run errands and move shipments in Lagos without being there in person. The barriers were trust and price transparency: customers wanted to know exactly what they would pay, and see proof the job was done, before handing over money.",
    discovery: [
      "Four very different services - market runs, errands, airport rescue, and import/export with warehousing - each needed its own clear path to a request",
      "Price uncertainty was the biggest reason to hesitate, so the quote had to come before any payment",
      "Customers outside Nigeria needed visible proof of progress: receipts, photo updates and a clear dispute process",
    ],
    scope: ["Brand Identity", "Web Design", "Web Development", "Request & Quote Flow"],
    features: [
      "Dedicated request paths for Market Run, Errand Run, Airport Rescue and Import/Export",
      "Quote-first ordering: an itemised quote before any payment",
      "Paystack payments and real-time order tracking",
      "Receipts and photo updates as proof of delivery",
      "Published dispute and refund process",
    ],
    stack: [],
    process:
      "Built the experience around the two things that stop people handing an errand to a stranger: not knowing the price and not seeing the work. Every service leads to the same simple flow - request, itemised quote, payment, tracked delivery - with proof at each step.",
    results: [
      { value: "Live", label: "Taking requests across four services at werunam.com", source: "public" },
      { value: "Quote-first", label: "Itemised quote, then Paystack payment and order tracking", source: "public" },
      { value: "Lagos + diaspora", label: "Serves customers in Lagos and Nigerians abroad", source: "public" },
    ],
    relatedSlugs: ["najec-fmcg", "clwcf"],
    sector: "Logistics & errands",
    highlight: "Quote-first ordering with Paystack payments and live tracking",
    highlightSource: "Built and run in-house",
    tint: "#fbe9dc",
    kind: "in-house",
    caseStudy: {
      summary:
        "WeRunAm is our own product: a request-based service that shops Lagos markets, runs errands, recovers items stuck at the airport and handles import and export, for people who can't be there themselves. In a market where many people have lost money to informal agents, the product had to earn trust before it could sell convenience. We designed, built and run it in-house around one rule: quote first, then payment, then proof at every step.",
      facts: [
        { label: "Product", value: "WeRunAm, designed, built and run by Lumixus Studio" },
        { label: "Sector", value: "Errands, sourcing & logistics" },
        { label: "Customers", value: "Busy professionals, families, businesses and Nigerians abroad" },
        { label: "Scope", value: "Brand identity, web design, web development, request & quote flow" },
      ],
      before: {
        placeholder: "Built from scratch: there was no earlier version of WeRunAm.",
        caption:
          "Before WeRunAm, the usual option was an informal agent: no price until the job was done, no receipt, and no way to see what was happening from abroad.",
      },
      after: {
        image: "/work/werunam.jpg",
        caption:
          "\"You need it done. We run am.\" Three services up front, a single \"Start a Run\" action, and trust signals (Paystack, quote-first pricing) right under the call to action.",
        sourceUrl: "https://werunam.com/",
        sourceLabel: "Live at werunam.com",
      },
      startingPoint: [
        "People who need goods sourced or errands run in Lagos often can't be there: busy professionals, families, businesses, and Nigerians living abroad.",
        "The usual alternative is an informal agent, and many customers have heard of someone losing money that way. Trust, not convenience, was the real obstacle.",
        "Not knowing the price was the biggest reason to hesitate. Customers wanted to know what they would pay before they handed over any money.",
        "The four services (market runs, errands, airport rescue, and import/export with warehousing) each had a very different customer and request, so one generic contact form would not work.",
      ],
      objectives: [
        "Make it feel safe to hand money and an errand to someone you have never met.",
        "Show the price, and get the customer's approval, before anything is bought.",
        "Give each service its own clear path from landing to request.",
        "Give customers, especially those abroad, visible proof of progress until delivery.",
      ],
      strategy: [
        {
          title: "Trust is the product",
          body: "The site says it plainly in a section titled \"Built for trust, not just convenience\". Secure payments, verified sourcing, receipts and real-time status updates are the main offer, not small print.",
        },
        {
          title: "Quote first, pay second",
          body: "Every request leads to the same flow: tell us what you need, we source it, you review pricing and approve any substitution, then we buy and deliver. The customer approves the price before any money moves.",
        },
        {
          title: "One flow, many services",
          body: "Market Run, Errand Run and Airport Rescue each get their own page and their own button, but they all lead into the same request-and-quote process, so the experience feels familiar whichever one you start with.",
        },
        {
          title: "Say what we won't do",
          body: "Errands are reviewed for feasibility and legality, and Airport Rescue states clearly that submitting a request doesn't guarantee recovery. Being honest about the limits makes the promises more believable.",
        },
      ],
      execution: [
        {
          title: "Brand and message",
          body: "A name and line that sound like how Lagos talks (\"You need it done. We run am.\"), with a warm orange identity and the three core services named in the first screen.",
        },
        {
          title: "Service paths",
          body: "A dedicated path for each service, starting with Market Run as the flagship: sourcing from markets such as Mile 12, Balogun, Alaba and Computer Village, plus supermarkets across Lagos.",
          items: ["Market Run", "Errand Run", "Airport Rescue", "Import & export, warehousing"],
        },
        {
          title: "Request, quote and approval",
          body: "Customers list products, quantities and preferences. Pricing and substitution information comes back for approval before any purchase.",
          items: ["Quote-first pricing", "Substitutions need your approval", "Accounts with sign-in"],
        },
        {
          title: "Payment, tracking and proof",
          body: "Paystack payments, order status updates, purchase receipts and photo or video updates before dispatch, with privacy, terms and refund policies published.",
          items: ["Paystack payments", "Real-time order status", "Receipts and photo updates", "Published refund policy"],
        },
      ],
      measurement:
        "Everything listed here can be checked on werunam.com. WeRunAm is our own product, so these are features you can see, not client-reported numbers. We'll publish request and conversion figures once we have a documented period to share.",
      lessons: [
        {
          title: "Trust beats convenience",
          body: "Where people have been burned by informal agents, proof at every step sells better than speed.",
        },
        {
          title: "Price before payment removes the biggest hesitation",
          body: "Putting the quote before the payment answers the question that stops most people from starting a request.",
        },
        {
          title: "We live with our own decisions",
          body: "Running the product ourselves means we deal with every UX choice long after launch, and we bring that experience to client work.",
        },
      ],
      offer: "Client Acquisition System",
      ctaLine: "Selling something people hesitate to pay for up front? Let's design the trust into your website.",
    },
  },
  {
    slug: "rdj-estates",
    name: "RDJ Estates",
    link: "https://rdjestates.com/",
    // rdjestates.com stopped resolving (checked Nov 2026). Restore to "live"
    // once the domain is back up.
    liveStatus: "offline",
    archiveUrl: "https://web.archive.org/web/20250322184052/https://rdjestates.com/",
    tagline: "A conversion-focused website for a premium real estate firm",
    image: "/rdj-estates.png",
    gallery: ["/rdj-estates.png"],
    tags: ["Web Design", "CRO", "SEO"],
    outcome: "convert",
    problem:
      "RDJ Estates was generating traffic but losing potential buyers at every step - unclear CTAs, a dated design, and no trust signals to justify premium pricing.",
    discovery: [
      "A full UX audit identified 11 distinct friction points across the enquiry flow",
      "CTAs were inconsistent and buried, leaving visitors without a clear next step",
      "Nothing on the site justified premium pricing - no trust signals, no social proof, no differentiation from lower-tier listings",
    ],
    scope: ["UX Audit", "Web Design", "Conversion Optimization", "SEO"],
    features: [
      "Property listing pages with detailed specs",
      "Multi-step enquiry flow",
      "Trust badges and testimonial integration",
      "WhatsApp CTA integration",
      "Fast-loading image galleries",
    ],
    stack: ["Figma", "WordPress", "Elementor"],
    process:
      "Ran a full UX audit identifying 11 friction points in the existing flow. Redesigned from the ground up with CRO principles guiding every section decision.",
    results: [
      { value: "+58%", label: "Enquiry form completions after launch", source: "client-reported" },
      { value: "3", label: "High-value property sales from site enquiries within 45 days of launch", source: "client-reported" },
      { value: "2.1×", label: "Average session duration", source: "unconfirmed" },
    ],
    relatedSlugs: ["najec-fmcg", "clwcf"],
    sector: "Real estate",
    highlight: "Enquiry form completions up 58%",
    highlightSource: "Client-reported, after launch",
    tint: "#e8edf8",
    kind: "client",
    imageStyle: "mockup",
    caseStudy: {
      summary:
        "RDJ Estates sells affordable and luxury homes, where a single sale is worth a great deal and buyers need a lot of reassurance before they make contact. Their site was getting visitors but not turning them into conversations. We audited the whole enquiry journey, rebuilt the site around one clear next step and the proof that justifies premium pricing, and in the 45 days after launch the client reported three high-value sales that started as website enquiries.",
      facts: [
        { label: "Client", value: "RDJ Estates" },
        { label: "Industry", value: "Residential & commercial real estate development" },
        { label: "Buyers", value: "Home buyers and investors comparing affordable and luxury housing" },
        { label: "Engagement", value: "UX audit, redesign, conversion optimisation, on-page SEO" },
      ],
      before: {
        caption:
          "Visitors arrived, browsed and left. Calls to action changed from page to page, and nothing on the site explained why RDJ was worth a premium.",
      },
      after: {
        image: "/rdj-estates.png",
        fit: "contain",
        caption:
          "One promise, one next step: a clear headline about sustainable, quality homes, a single \"Start your journey\" path, and proof placed before the ask.",
        sourceUrl: "https://web.archive.org/web/20250322184052/https://rdjestates.com/",
        sourceLabel: "Archived copy of the launched site, March 2025",
      },
      startingPoint: [
        "Traffic was arriving, but very few visitors became enquiries. The site was failing at the conversion step, not at getting found.",
        "Our UX audit found 11 separate points of friction between a visitor landing on the site and an enquiry reaching the sales team.",
        "Calls to action were inconsistent and often buried, so a visitor ready to ask about a property had no obvious way to do it.",
        "The site looked no different from lower-priced listings. With no testimonials, trust signals or clear differentiation, the premium price had nothing behind it.",
      ],
      objectives: [
        "Make the next step obvious on every page, so a ready buyer never has to look for how to get in touch.",
        "Show the proof that justifies premium pricing before asking for anything.",
        "Make enquiries easy to start on mobile, including for buyers who would rather message than fill in a form.",
        "Put on-page SEO foundations in place so property and service pages can be found in search.",
      ],
      strategy: [
        {
          title: "Fix conversion before chasing more traffic",
          body: "Visitors were already arriving, so more traffic would only have meant more people leaving. We started with the 11 friction points the audit found and ranked them by how directly each one blocked an enquiry.",
        },
        {
          title: "One promise, one path",
          body: "The homepage leads with the buyer's outcome, a quality, energy-efficient home, and a single \"Start your journey\" action. The same enquiry path repeats across the site instead of changing from page to page.",
        },
        {
          title: "Proof before the ask",
          body: "Testimonials, trust badges and real project pages sit in the visitor's path before the enquiry form, because a high-value buyer needs reassurance before they hand over contact details.",
        },
        {
          title: "Let buyers choose how to start",
          body: "Some buyers want to fill in a form; many in this market would rather send a message. We built a multi-step enquiry flow and a WhatsApp option, so neither group is turned away.",
        },
      ],
      execution: [
        {
          title: "UX audit",
          body: "A page-by-page review of the existing site and enquiry flow, ending with 11 documented friction points and a prioritised fix list.",
        },
        {
          title: "Messaging and structure",
          body: "We rewrote the page hierarchy around how buyers decide: who RDJ is, what they build, the proof, then the next step.",
        },
        {
          title: "Design and build",
          body: "Designed in Figma and built in WordPress with Elementor.",
          items: [
            "Property listing pages with detailed specs",
            "Multi-step enquiry flow",
            "Testimonials and trust badges",
            "WhatsApp click-to-chat",
            "Fast-loading image galleries",
          ],
        },
        {
          title: "Launch and SEO foundations",
          body: "On-page SEO for service and property pages, and image galleries built to load fast so large property photos don't slow buyers down.",
        },
      ],
      measurement:
        "RDJ Estates shared these figures from their own records. Property sales also depend on pricing, available stock and the sales team's follow-up, so we count the three sales as outcomes the new site contributed to, not ones it caused on its own.",
      lessons: [
        {
          title: "Conversion was the bottleneck, not traffic",
          body: "The quickest win came from removing friction for people who were already visiting, not from buying more traffic.",
        },
        {
          title: "High-value buyers need proof first",
          body: "Moving testimonials and trust signals in front of the enquiry form gave buyers a reason to start a conversation.",
        },
        {
          title: "Offer more than one way to start",
          body: "Offering both a form and WhatsApp meant buyers could start the conversation in whichever way they already preferred.",
        },
      ],
      offer: "Client Acquisition System",
      ctaLine: "Getting visitors but not enquiries? That is exactly what our Pipeline Audit is built to diagnose.",
    },
  },
  {
    slug: "scris-enterprise",
    link: "https://scris-enterprise.netlify.app/",
    liveStatus: "live",
    name: "Scris Enterprise",
    tagline: "Professional Writing Services That Drive Results",
    image: "/scris-enterprise.png",
    gallery: ["/scris-enterprise.png", "/scris-enterprise.png"],
    tags: ["Web Design", "Branding", "SEO"],
    outcome: "modernize",
    problem:
      "Scris Enterprise needed a digital presence that communicated credibility to enterprise hiring managers while staying approachable for job seekers - two very different audiences, one website.",
    discovery: [
      "Enterprise hiring managers and individual job seekers were being served the same generic messaging on one homepage",
      "Stakeholder interviews surfaced two distinct decision journeys that needed separate paths through the site",
      "No dedicated trust-building content existed to reassure enterprise clients before a conversation started",
    ],
    scope: ["Brand Strategy", "Visual Identity", "Web Design", "On-page SEO"],
    features: [
      "Professional copywriting and content strategy",
      "Trust-building social proof sections",
      "Mobile-first responsive layouts",
      "SEO-optimized content structure",
      "Clear conversion funnels for both user types",
    ],
    stack: ["Figma", "Next.js", "Tailwind CSS"],
    process:
      "Started with stakeholder interviews to map both user journeys, then developed a unified visual language that spoke to enterprise clients and candidates equally. Three design iterations before final launch.",
    results: [
      { value: "3 weeks", label: "From kickoff to launch", source: "our-records" },
      { value: "−35%", label: "Mobile bounce rate", source: "client-reported" },
      { value: "Top 5", label: "Google ranking for target keywords within 60 days", source: "unconfirmed" },
    ],
    relatedSlugs: ["chris-global", "rdj-estates"],
    sector: "Writing services",
    highlight: "Mobile bounce rate down 35%",
    highlightSource: "Client-reported",
    tint: "#e6f2ea",
    kind: "client",
  },
  {
    slug: "chris-global",
    name: "Chris Global Limited",
    link: "https://chrisglobal.netlify.app/",
    liveStatus: "live",
    tagline: "Digital brand overhaul for an international trading company",
    image: "/chris-global.png",
    gallery: ["/chris-global.png", "/nextcash.png"],
    tags: ["Branding", "Web Design", "Social Media"],
    outcome: "authority",
    problem:
      "Chris Global's online presence didn't reflect the scale of their operations - they were trading internationally but looked like a local business online, costing them credibility with new partners.",
    discovery: [
      "An internationally trading company presented online like a local operation, creating a credibility gap with new partners",
      "Leadership interviews surfaced real competitive differentiators that had never been articulated anywhere public-facing",
      "No content system existed to consistently reinforce scale and credibility across web, print, and social",
    ],
    scope: ["Rebrand", "Web Design", "Social Media Strategy", "Content System"],
    features: [
      "International-grade brand identity",
      "Multi-service web architecture",
      "Content calendar and social templates",
      "Partner and client showcase section",
      "News and updates module",
    ],
    stack: ["Figma", "WordPress"],
    process:
      "Interviewed leadership to extract true competitive differentiators, then built a premium identity system that scaled consistently across web, print, and social media.",
    results: [
      { value: "3", label: "Inbound partnership enquiries in the first 60 days", source: "client-reported" },
      { value: "4×", label: "Social media following in 90 days", source: "unconfirmed" },
      { value: "\"Much larger\"", label: "How 3 new international partners described the brand", source: "unconfirmed" },
    ],
    relatedSlugs: ["najec-fmcg", "scris-enterprise"],
    sector: "International trade",
    highlight: "3 inbound partnership enquiries in 60 days",
    highlightSource: "Client-reported",
    tint: "#e3edf8",
    kind: "client",
  },

  // Archived from the portfolio (Oct 2026): the published visuals did not
  // reflect the current standard of Lumixus work. Kept here for reference.
  // {
  //   slug: "global-value-pedestal",
  //   name: "Global Value Pedestal",
  //   tagline: "Brand identity system for an HR consultancy building Africa's executive talent pipeline",
  //   image: "/pvg.jpeg",
  //   gallery: ["/pvg.jpeg", "/pvg1.png"],
  //   tags: ["Branding", "Social Media"],
  //   outcome: "authority",
  //   problem:
  //     "In a professional services market where trust is everything, GVP's generic visual identity was undermining their credibility before a single conversation was had. Prospects couldn't distinguish them from dozens of similar firms, and their social media presence was inconsistent and forgettable.",
  //   discovery: [
  //     "A generic visual identity made GVP indistinguishable from dozens of similar consultancies",
  //     "Leadership's stated differentiators didn't match what clients actually came back for - only the positioning workshop surfaced the real ones",
  //     "Social media presence was inconsistent enough to be actively forgettable, not just underperforming",
  //   ],
  //   scope: ["Brand Strategy", "Logo Design", "Brand Identity", "Social Media Templates"],
  //   features: [
  //     "Full logo suite - primary, secondary, and icon mark variants",
  //     "Color system, typography scale, and usage guidelines",
  //     "Brand voice and tone framework tailored to corporate B2B",
  //     "30+ branded social media templates for LinkedIn and Instagram",
  //     "Business stationery and pitch deck templates",
  //     "Brand guidelines document for internal and agency use",
  //   ],
  //   stack: ["Figma", "Adobe Illustrator", "Canva Pro"],
  //   process:
  //     "Ran a brand positioning workshop with leadership to extract GVP's real differentiators - not what they thought they were, but what their clients consistently came back for. Built the identity around precision and elevation: every touchpoint had to feel as calibrated as the talent they placed.",
  //   results: [
  //     "Full brand identity delivered and adopted in 2 weeks",
  //     "Immediately rolled out across all client-facing materials",
  //     "Reported increase in perception of premium positioning by new prospects",
  //   ],
  //   relatedSlugs: ["rdj-estates", "myt40"],
  // },
  // {
  //   slug: "gloren-ateliers",
  //   name: "Gloren Ateliers",
  //   tagline: "Luxury brand identity and digital presence for an African fashion atelier",
  //   image: "/gloreen.png",
  //   gallery: ["/gloreen.png", "/gloreen1.png", "/gloreen2.png"],
  //   tags: ["Branding", "Social Media"],
  //   outcome: "authority",
  //   problem:
  //     "Gloren Ateliers was producing world-class bespoke fashion but presenting it through inconsistent, informal channels. Their brand needed to match the craftsmanship of their garments - premium, intentional, and immediately recognisable - but nothing in their visual identity communicated that.",
  //   discovery: [
  //     "Visual presentation was inconsistent across channels, with no single identity tying it together",
  //     "The brand's craftsmanship wasn't reflected anywhere in its logo, content, or tone of voice",
  //     "Informal, ad-hoc content was undercutting the premium positioning the garments themselves justified",
  //   ],
  //   scope: ["Brand Identity", "Visual Language", "Social Media Strategy", "Content Templates"],
  //   features: [
  //     "Luxury logo and wordmark with custom lettering direction",
  //     "Instagram content system with 40+ branded templates",
  //     "Brand story and tone of voice document",
  //     "Launch campaign creative direction",
  //   ],
  //   stack: ["Figma", "Adobe Illustrator", "Canva Pro"],
  //   process:
  //     "Fashion branding demands restraint. We stripped everything back to the atelier's core truth - meticulous craft. The visual identity was built around negative space, texture, and precision, letting the garments speak without competing visual noise. Every element earns its place.",
  //   results: [
  //     "Brand identity and content system launched in 3 weeks",
  //     "Instagram following grew 3× in the first 60 days post-launch",
  //     "Featured in 2 Lagos fashion editorial pieces within the first quarter",
  //   ],
  //   relatedSlugs: ["global-value-pedestal", "najec-fmcg"],
  // },

  // Not in the current homepage selection (Oct 2026).
  // {
  //   slug: "myt40",
  //   link: "https://myt40.com/",
  //   name: "MyT40",
  //   tagline: "Website and positioning for a transportation-technology company selling to logistics firms",
  //   image: "/myt40.png",
  //   gallery: ["/myt40.png", "/myt40.png"],
  //   tags: ["Web Design", "Branding", "SEO"],
  //   outcome: "modernize",
  //   problem:
  //     "MyT40 needed a website that clearly communicated its expertise in transportation technology while showing logistics companies how its solutions simplify operations, improve efficiency, and support long-term growth.",
  //   discovery: [
  //     "Logistics decision-makers couldn't quickly tell how the platform applied to their day-to-day operations",
  //     "The existing narrative leaned on generic tech language instead of transportation and logistics specifics",
  //     "Efficiency and growth benefits weren't made tangible anywhere on the site",
  //   ],
  //   scope: ["Brand Strategy", "Visual Identity", "Web Design", "On-page SEO"],
  //   features: [
  //     "Providing innovative tech solutions for the transportation industry",
  //     "Trust-building social proof sections",
  //     "Mobile-first responsive layouts",
  //     "SEO-optimized content structure",
  //     "Clear conversion funnels for logistics decision-makers",
  //   ],
  //   stack: ["Figma", "Next.js", "Tailwind CSS"],
  //   process:
  //     "Started with stakeholder interviews to map how logistics buyers actually evaluate a transportation-tech vendor, then developed a visual language that spoke directly to that audience. Three design iterations before final launch.",
  //   results: [      
  //     "Launched in 2 weeks",
  //     "Mobile bounce rate reduced by 35%",
  //     "Top-5 Google ranking for target keywords within 60 days",
  //   ],
  //   relatedSlugs: ["core360analytics", "scris-enterprise"],
  // },
  // {
  //   slug: "core360analytics",
  //   name: "Core360 Analytics",
  //   link: "https://core360analytics.tech/",
  //   tagline: "A unified academic management platform consolidating six campus systems into one",
  //   gallery: ["/core360analytics.png"],
  //   tags: ["Web Design", "Web Dev"],
  //   outcome: "modernize",
  //   problem:
  //     "University departments were running on six disconnected systems. Students, lecturers, administrators, wellness staff, student union officials, and executives each had separate tools that couldn't communicate - duplicated data, administrative chaos, and a frustrating experience for everyone on campus.",
  //   discovery: [
  //     "Six departments running six disconnected systems with no shared source of truth",
  //     "Data was re-entered by hand across student, lecturer, admin, wellness, SUG, and executive tools",
  //     "Each of the six user groups needed a genuinely different workflow, not one generic dashboard",
  //   ],
  //   scope: ["UI/UX Design", "Web Development", "Design System", "Multi-portal Architecture"],
  //   features: [
  //     "Portal modules - Student, Lecturer, Admin, Wellness, SUG, Executive",
  //     "Student dashboard: GPA analytics, course tracking, and petition management",
  //     "Lecturer dashboard: grade moderation, material uploads, and performance tracking",
  //     "Wellness portal: peer tutoring marketplace and mental health resource library",
  //     "Executive analytics: institution-wide reporting and oversight tools",
  //   ],
  //   stack: ["Figma", "Next.js", "Tailwind CSS", "TypeScript"],
  //   process:
  //     "Started by mapping all six user personas and their distinct journeys before designing a single screen. Built a shared component library first, then layered each portal on top - ensuring brand consistency while preserving each role's unique functionality. Three full rounds of stakeholder review before launch.",
  //   results: [
  //     "Six fragmented campus systems unified into one coherent platform",
  //     "Admin overhead significantly reduced across all departments",
  //     "Full institution rollout delivered on schedule",
  //   ],
  //   relatedSlugs: ["scris-enterprise", "myt40"],
  // },
]

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug)
}

export function getRelatedProjects(slugs: string[]): Project[] {
  return projects.filter((p) => slugs.includes(p.slug))
}
