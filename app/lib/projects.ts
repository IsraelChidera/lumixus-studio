/**
 * Where a result comes from. Only the first three are shown publicly:
 * - "public":          anyone can check it today on the live site
 * - "client-reported": the client shared it from their own data
 * - "our-records":     a fact from our own project records
 * - "unconfirmed":     we hold the claim but have no evidence on file - hidden
 *                      from every page until it is confirmed and re-labelled
 */
export type Evidence = "public" | "client-reported" | "our-records" | "unconfirmed"

export type Result = {
  /** Short headline value, e.g. "+58%" */
  value: string
  label: string
  source: Evidence
}

export const EVIDENCE_LABEL: Record<Exclude<Evidence, "unconfirmed">, string> = {
  public: "See it on the live site",
  "client-reported": "Client-reported",
  "our-records": "From our project records",
}

export const visibleResults = (results: Result[]) => results.filter((r) => r.source !== "unconfirmed")

export type Shot = { image: string; width: number; height: number; caption: string }

/**
 * Only for projects where we hold a real screenshot of the old site. No
 * screenshot, no `comparison`: the page then shows the finished site alone.
 */
export type Comparison = {
  before: Shot
  after: Shot
  /** What was there, what replaced it, and why that matters to the client */
  changes: { title: string; before: string; after: string; value: string }[]
}

export type Project = {
  slug: string
  name: string
  link?: string
  /** "offline" = the client's domain no longer resolves, so we don't link to it */
  liveStatus?: "live" | "offline"
  tagline: string
  /** Fallback when there is no capture in screens.ts */
  image?: string
  tags: string[]
  /** What the client needed and what we did about it, in a few sentences */
  summary: string
  facts: { label: string; value: string }[]
  stack: string[]
  comparison?: Comparison
  /** What we built, each with the reason it's worth having */
  value: { title: string; body: string }[]
  results: Result[]
  quote?: { text: string; name: string; role: string }
  ctaLine: string
  relatedSlugs: string[]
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
  /** One of the three projects that lead the homepage and the /work page */
  flagship?: boolean
}

export const projects: Project[] = [
  // Homepage order = the order below. The three marked `flagship` lead the
  // homepage and the /work page.

  {
    slug: "clwcf",
    flagship: true,
    name: "Children Living With Cancer Foundation",
    link: "https://clwcf-ngo.org/",
    liveStatus: "live",
    tagline: "We rebuilt a children's cancer charity's website so people who want to help can give straight away",
    tags: ["Web Design", "Web Dev", "Copy"],
    summary:
      "CLWCF helps pay for treatment for children with cancer in Lagos. Their old homepage asked for help with hospital bills but had no donate button next to the request, and its photos weren't loading. We rebuilt it so a visitor sees what is needed, how much is left to raise, and where to give, all on the first screen.",
    facts: [
      { label: "Client", value: "Children Living With Cancer Foundation (CLWCF)" },
      { label: "Who it's for", value: "Donors and volunteers in Nigeria and the UK" },
      { label: "What we did", value: "Website redesign, copy, donation page, volunteer route" },
      { label: "Year", value: "2026" },
    ],
    stack: ["WordPress", "Elementor", "Paystack"],
    comparison: {
      before: {
        image: "/work/clwcf-before.jpg",
        width: 1280,
        height: 2645,
        caption: "The homepage in October 2026, before the redesign.",
      },
      after: {
        image: "/work/clwcf-after.jpg",
        width: 1280,
        height: 2645,
        caption: "The homepage now, live at clwcf-ngo.org.",
      },
      changes: [
        {
          title: "The hospital bill appeal",
          before: "Two large numbers, with no button beside them. \"Click to Donate\" was more than halfway down the page.",
          after: "The same appeal on the first screen, with a 17% progress ring, the amount still needed and a Give now button.",
          value: "Someone who reads the appeal can act on it there and then, without hunting for a way to give.",
        },
        {
          title: "Photos and logos",
          before: "An empty blue box where the main photos should be, and 18 more images that didn't load, including every partner logo.",
          after: "Real photos of the children, volunteers and events.",
          value: "Donors are trusting a charity with money. A page that looks broken makes them wonder if anyone is still running it.",
        },
        {
          title: "What the buttons say",
          before: "\"Click here\" and \"Continue Reading\".",
          after: "\"Give now\", \"Support treatment\", \"Support education\", \"Become a volunteer\".",
          value: "People know what they're saying yes to before they click.",
        },
        {
          title: "Ways to help",
          before: "One donate button and one volunteer button, side by side, with nothing about what either one leads to.",
          after: "Three choices: fund a child's treatment, keep a child in school, or give your time.",
          value: "A donor can see where the money goes, and someone who can't give money still has a way in.",
        },
        {
          title: "Who runs it",
          before: "No names or faces from the foundation on the homepage.",
          after: "The founder, Dr Nneka Nwobbi, and board members, with photos and their stories.",
          value: "It's easier to give when you can see who is responsible for the money.",
        },
      ],
    },
    value: [
      {
        title: "Giving takes less thought",
        body: "The donation page offers ₦5,000, ₦10,000, ₦25,000 and ₦50,000, or any amount the donor types in. They pay online through Paystack, or by bank transfer with the account details on the same page.",
      },
      {
        title: "A reason to share the site",
        body: "Flip cards give short facts about childhood cancer, most with the source linked. Awareness is half of the foundation's work, and now it has something people can pass on.",
      },
      {
        title: "Supporters abroad have a local contact",
        body: "The Lagos and London offices each have their own address, phone number and email at the bottom of every page.",
      },
    ],
    results: [
      { value: "1 click", label: "From the hospital bill appeal to the donation page", source: "public" },
      { value: "18", label: "Images that didn't load on the old homepage, now replaced or fixed", source: "our-records" },
      { value: "3", label: "Clear ways to help: treatment, education or your time", source: "public" },
    ],
    ctaLine: "Does your website make it easy for people to say yes? We'll show you where it gets in the way.",
    relatedSlugs: ["najec-fmcg", "werunam"],
    sector: "Charity",
    highlight: "The hospital bill appeal now has a Give now button on the first screen",
    highlightSource: "Before and after",
    tint: "#f4ecdf",
    kind: "client",
  },
  {
    slug: "najec-fmcg",
    flagship: true,
    name: "Najec FMCG",
    link: "https://najecfmcg.com/",
    liveStatus: "live",
    tagline: "A website that lets shops and distributors see prices, ask for a quote and order stock",
    image: "/najec-fmcg.png",
    tags: ["Branding", "Web Design", "Social Media"],
    summary:
      "Najec supplies drinks, food and household goods to shops and distributors across Nigeria. Their buyers want to know three things: what do you stock, what does it cost, and will it arrive. We built the site around those questions, and Najec says bringing a new retail partner on board now takes 40% less time.",
    facts: [
      { label: "Client", value: "Najec FMCG" },
      { label: "Who it's for", value: "Retailers, resellers, agents and distributors" },
      { label: "What we did", value: "Brand guidelines, website, social media templates, content plan" },
    ],
    stack: ["Figma", "WordPress", "Canva Pro"],
    value: [
      {
        title: "It talks to the shop owner",
        body: "The first line is \"Keep stock moving without the stress.\" That's the problem a retailer has every week, so the right buyer knows straight away they're in the right place.",
      },
      {
        title: "Prices are on the page",
        body: "Products show a name, pack size and price in naira. Buyers can check whether Najec works for them before anyone picks up the phone, so the sales team talks to people who already know the numbers.",
      },
      {
        title: "A quote is always one click away",
        body: "\"Get a quote\" is in the menu and in the first screen. The form asks for the buyer's role and what they need, so Najec can reply with pricing, and the site promises that reply within one business day.",
      },
      {
        title: "Regular buyers can serve themselves",
        body: "Customers log in to view products, place orders and check payments. Repeat orders don't have to go through a phone call.",
      },
      {
        title: "Each type of partner has a way in",
        body: "Agents, operators, resellers and distributors each get their own section and can ask for the details that apply to them.",
      },
      {
        title: "The brand looks the same everywhere",
        body: "We wrote the brand guidelines and made more than 50 social media templates, so the team can post without starting from a blank page or paying a designer each time.",
      },
    ],
    results: [
      { value: "−40%", label: "Time to bring a new retail partner on board", source: "client-reported" },
      { value: "4", label: "Partner types, each with their own way to apply", source: "public" },
      { value: "+220%", label: "Social media engagement", source: "unconfirmed" },
      { value: "2", label: "Industry trade shows where the brand was recognised", source: "unconfirmed" },
    ],
    quote: {
      text: "Partnering with Lumixus Studio was one of the best decisions we made. Fast, user-friendly, and now a real asset to our growth. Real business understanding, real results.",
      name: "Mr. Nebolisa",
      role: "Managing Director, NAJEC FMCG",
    },
    ctaLine: "Can a buyer get a price from your website today? If not, let's fix that.",
    relatedSlugs: ["clwcf", "chris-global"],
    sector: "FMCG distribution",
    highlight: "New retail partners brought on board in 40% less time",
    highlightSource: "Client-reported",
    tint: "#ebe8fa",
    kind: "client",
    imageStyle: "mockup",
  },
  {
    slug: "werunam",
    flagship: true,
    name: "WeRunAm",
    link: "https://werunam.com/",
    liveStatus: "live",
    tagline: "Our own Lagos errand service, where customers order on WhatsApp and approve the price before they pay",
    tags: ["Branding", "Web Design", "Web Dev"],
    summary:
      "WeRunAm shops the market, runs errands, buys gifts and finds hard-to-get products for people in Lagos and Nigerians abroad. We own it and run it. The hard part is trust, because we're asking people to send money to someone they haven't met. So the site shows exactly what happens to that money, and nothing is bought until the customer approves the price.",
    facts: [
      { label: "Business", value: "WeRunAm, built and run by Lumixus Studio" },
      { label: "Who it's for", value: "Busy professionals, families, small businesses and Nigerians abroad" },
      { label: "What we did", value: "Brand, website, copy, ordering process" },
    ],
    stack: [],
    value: [
      {
        title: "You approve the price first",
        body: "Every quote lists the items, our service fee and delivery separately. The customer sees what they're paying for and says yes before we spend anything.",
      },
      {
        title: "Ordering is a WhatsApp message",
        body: "There's no app to download and no account to create. \"Make a Request\" opens a chat, and people write what they need the way they'd text a friend.",
      },
      {
        title: "You can see how it works before you ask",
        body: "The first screen shows a sample request, a quote waiting for approval and a delivery with photo and receipt. A new customer understands the whole service in a few seconds.",
      },
      {
        title: "Four services, easy to tell apart",
        body: "Market Run, Errand Run, Gift Run and Sourcing Run each list what's included and have their own request button, so people find their own problem quickly.",
      },
      {
        title: "It answers the scam question",
        body: "The site says we'll never ask for card details, a PIN or an OTP. It also shows the registration number, the office address and the refund policy.",
      },
    ],
    results: [
      { value: "₦0", label: "Paid before the customer approves the quote", source: "public" },
      { value: "3", label: "Costs listed separately: items, service fee, delivery", source: "public" },
      { value: "4", label: "Services, all ordered from one WhatsApp chat", source: "public" },
    ],
    ctaLine: "Do customers hesitate before they pay you? We can help your website answer their doubts.",
    relatedSlugs: ["najec-fmcg", "clwcf"],
    sector: "Errands and sourcing",
    highlight: "Customers approve an itemised price before they pay anything",
    highlightSource: "Built and run by us",
    tint: "#fbe9dc",
    kind: "in-house",
  },
  {
    slug: "rdj-estates",
    name: "RDJ Estates",
    link: "https://rdjestates.com/",
    // rdjestates.com doesn't resolve (checked again Jan 2027). Change to "live"
    // once the domain is back up. The Wayback Machine copy crashes on some
    // visits, so the page does not link to it.
    liveStatus: "offline",
    tagline: "A property website that gave buyers one clear way to enquire",
    image: "/rdj-estates.png",
    tags: ["Web Design", "CRO", "SEO"],
    summary:
      "RDJ Estates develops, builds and renovates homes and commercial property. One sale is worth a lot, so every lost enquiry is expensive. We went through the whole enquiry process, found 11 places where buyers could get stuck, and designed the site to remove them. RDJ reported 58% more completed enquiry forms, and three property sales from website enquiries in the first 45 days.",
    facts: [
      { label: "Client", value: "RDJ Estates" },
      { label: "Who it's for", value: "Home buyers and property investors" },
      { label: "What we did", value: "Website review, redesign, enquiry process, on-page SEO" },
    ],
    stack: ["Figma", "WordPress", "Elementor"],
    value: [
      {
        title: "One next step",
        body: "\"Start your journey\" sits right under the headline on desktop and mobile. A buyer who is ready to talk knows what to press.",
      },
      {
        title: "A reason to pick RDJ",
        body: "\"Find Your Sustainable Dream Home\" tells buyers what's different: quality homes built to use less energy. That gives the price something to stand on.",
      },
      {
        title: "Buyers can search by location",
        body: "Location is the first thing most buyers ask about, so the search box is right there on the homepage.",
      },
      {
        title: "The awkward questions are answered",
        body: "The FAQ covers budget, custom designs, renovations and how long a project takes. Buyers often hold back on those, so answering them early keeps the conversation going.",
      },
      {
        title: "Customers speak before RDJ asks",
        body: "Visitors see finished projects and read what past customers say before the page asks them to get in touch.",
      },
    ],
    results: [
      { value: "+58%", label: "Completed enquiry forms after launch", source: "client-reported" },
      { value: "3", label: "Property sales from website enquiries in the first 45 days", source: "client-reported" },
      { value: "2.1×", label: "Average session duration", source: "unconfirmed" },
    ],
    ctaLine: "Getting visitors but not enquiries? We'll show you where they drop off.",
    relatedSlugs: ["najec-fmcg", "clwcf"],
    sector: "Real estate",
    highlight: "58% more completed enquiry forms",
    highlightSource: "Client-reported",
    tint: "#ffffff", // matches the white background baked into the mockup
    kind: "client",
    imageStyle: "mockup",
  },
  {
    slug: "scris-enterprise",
    name: "Scris Enterprise",
    link: "https://scris-enterprise.netlify.app/",
    liveStatus: "live",
    tagline: "A website that lets a writing company show its work before the client asks for samples",
    image: "/scris-enterprise.png",
    tags: ["Web Design", "Branding", "SEO"],
    summary:
      "Scris writes for businesses, students and job seekers: blog posts, proposals, CVs, research projects. With that many services, visitors can easily get lost. We grouped everything into six clear categories, put real writing samples on the site, and made WhatsApp available for quick questions. It went from kickoff to launch in three weeks.",
    facts: [
      { label: "Client", value: "Scris Enterprise" },
      { label: "Who it's for", value: "Businesses, professionals, students and job seekers" },
      { label: "What we did", value: "Brand, website, on-page SEO" },
    ],
    stack: ["Figma", "Next.js", "Tailwind CSS"],
    value: [
      {
        title: "People find their service quickly",
        body: "Services are grouped into six categories, and each one lists what's included. Someone who needs a CV doesn't have to read about blog posts first.",
      },
      {
        title: "The writing sells the writing",
        body: "The portfolio has samples in finance, tech, sport, real estate and poetry. A client can judge the quality before getting in touch.",
      },
      {
        title: "The blog gives Google something to find",
        body: "Scris can publish articles on its own site, so people searching those topics have a way to come across the company.",
      },
      {
        title: "Common questions are already answered",
        body: "The FAQ covers how to order, how long it takes, revisions, urgent jobs, payment and NDAs. That's fewer repeat messages for the team.",
      },
      {
        title: "WhatsApp is one tap away",
        body: "A WhatsApp button stays on screen, so a quick question can turn into a job.",
      },
    ],
    results: [
      { value: "3 weeks", label: "From kickoff to launch", source: "our-records" },
      { value: "−35%", label: "Mobile visitors leaving after one page", source: "client-reported" },
      { value: "Top 5", label: "Google ranking for target keywords within 60 days", source: "unconfirmed" },
    ],
    ctaLine: "Do you offer more than your website makes clear? Let's sort it out.",
    relatedSlugs: ["chris-global", "rdj-estates"],
    sector: "Writing services",
    highlight: "From kickoff to launch in 3 weeks",
    highlightSource: "Our project records",
    tint: "#e6f2ea",
    kind: "client",
  },
  {
    slug: "chris-global",
    name: "Chris Cargo & Logistics",
    link: "https://chrisglobal.netlify.app/",
    liveStatus: "live",
    tagline: "A freight company's website where importers can see every service and ask for a quote",
    image: "/chris-global.png",
    tags: ["Branding", "Web Design", "Social Media"],
    summary:
      "Chris Cargo & Logistics, also known as Chris Global, moves goods by air, sea and road and clears them through customs. Importers are careful about who they hand a shipment to. We built a site that shows the full service, proves there's a real company behind it, and asks for one thing: a quote request. The company reported three partnership enquiries in the first 60 days.",
    facts: [
      { label: "Client", value: "Chris Cargo & Logistics Limited (Chris Global)" },
      { label: "Who it's for", value: "Importers, exporters and manufacturers" },
      { label: "What we did", value: "Rebrand, website, social media content" },
    ],
    stack: ["Figma", "WordPress"],
    value: [
      {
        title: "Requesting a quote is the main action",
        body: "\"Request a Quote\" is in the menu and in the first screen, with the phone number beside it for anyone who would rather call.",
      },
      {
        title: "Proof comes first",
        body: "Licensed customs agents, years in business, clients served and packages delivered are all on the first screen. Those are the checks an importer makes before sending cargo.",
      },
      {
        title: "All the services in one place",
        body: "Air freight, import and export, warehousing, customs clearing and transport are each explained in a sentence. Buyers can see that one company handles the whole trip.",
      },
      {
        title: "Customers can see their own industry",
        body: "The site names the sectors it serves, from e-commerce and textiles to construction and oil and gas.",
      },
      {
        title: "It's easy to check they're real",
        body: "The office address near Lagos airport, opening hours, email and phone number are all there, next to the contact form.",
      },
    ],
    results: [
      { value: "3", label: "Partnership enquiries in the first 60 days", source: "client-reported" },
      { value: "5", label: "Services explained on one page", source: "public" },
      { value: "4×", label: "Social media following in 90 days", source: "unconfirmed" },
      { value: "\"Much larger\"", label: "How 3 new international partners described the brand", source: "unconfirmed" },
    ],
    ctaLine: "Would a new customer trust your company from its website alone? Let's take a look.",
    relatedSlugs: ["najec-fmcg", "scris-enterprise"],
    sector: "Freight and logistics",
    highlight: "3 partnership enquiries in the first 60 days",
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
