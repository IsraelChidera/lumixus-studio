// Industry landing pages (/industries/[slug]). Each one speaks to one kind of
// buyer: their pains in their words, how we bring them leads, and only the
// case studies we actually delivered in or near that industry.
//
// Proof rules: `proofSlugs` must point at real projects in projects.ts. No
// invented results; the page shows each project's own labelled highlight.

export type Industry = {
  slug: string;
  name: string;
  /** Short label for links and the eyebrow */
  short: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  turn: string;
  intro: string;
  pains: { title: string; cost: string }[];
  approach: { title: string; body: string }[];
  proofSlugs: string[];
};

export const industries: Industry[] = [
  {
    slug: "real-estate",
    name: "Real estate",
    short: "Real estate",
    metaTitle: "Lead Generation for Real Estate Firms",
    metaDescription:
      "Lumixus brings real estate firms and developers more qualified buyer and tenant enquiries with targeted ads, listing landing pages and instant follow-up.",
    headline: "More qualified buyer and tenant enquiries.",
    turn: "Fewer time-wasters.",
    intro:
      "Your listings get views. What you need are serious buyers asking for a viewing. We put your properties in front of people with the budget and intent to act, and make sure no enquiry waits until morning.",
    pains: [
      {
        title: "Listings get views, not viewings",
        cost: "People scroll past, save, and never call, because nothing pushes them to take the next step.",
      },
      {
        title: "Portals own the relationship",
        cost: "Buyers who find you on a portal see your competitors' listings right beside yours.",
      },
      {
        title: "Enquiries wait too long",
        cost: "A buyer who enquires at 10pm and hears back at noon has already called someone else.",
      },
      {
        title: "Ad spend reaches the wrong people",
        cost: "Boosted posts reach people who were never going to buy, and nobody tracks which ad sold a unit.",
      },
    ],
    approach: [
      { title: "A page for every development", body: "Landing pages built to turn interest into booked viewings, not just page views." },
      { title: "Ads aimed at real buyers", body: "Campaigns targeted by location, budget and intent, tested and optimised every week." },
      { title: "Instant follow-up", body: "Every enquiry gets an immediate reply by email or WhatsApp, and your team gets an alert." },
      { title: "Tracked to the sale", body: "From enquiry to viewing to sale, so you know which campaigns actually sell property." },
    ],
    proofSlugs: ["rdj-estates"],
  },
  {
    slug: "logistics-and-distribution",
    name: "Logistics & distribution",
    short: "Logistics & distribution",
    metaTitle: "Lead Generation for Logistics & Distribution Companies",
    metaDescription:
      "Lumixus helps logistics, distribution and trading companies win new B2B accounts with quote-first landing pages, search and LinkedIn ads, and fast follow-up.",
    headline: "Win new accounts,",
    turn: "not just more of the same few.",
    intro:
      "When most of your volume comes from a handful of accounts, losing one hurts. We build a steady flow of new business enquiries from the retailers, manufacturers and procurement teams already looking for a partner like you.",
    pains: [
      {
        title: "Too much depends on a few accounts",
        cost: "Lose one big client and the whole month changes. There's no pipeline waiting behind them.",
      },
      {
        title: "Buyers can't get a quote easily",
        cost: "If a prospect has to call to find out what you do and what it costs, many simply won't.",
      },
      {
        title: "Your team chases cold lists",
        cost: "Hours go into calling people who never asked to hear from you, instead of buyers already looking.",
      },
      {
        title: "Nobody knows what brings contracts",
        cost: "Trade shows, referrals, ads, the website: the budget is spread thin and none of it is measured.",
      },
    ],
    approach: [
      { title: "Quote-first pages", body: "Pages for each service and route that let buyers request a quote in under a minute." },
      { title: "Be there when buyers search", body: "Search and LinkedIn campaigns aimed at the procurement and operations people who sign contracts." },
      { title: "Fast, consistent follow-up", body: "Quote requests answered quickly, with automated reminders so no enquiry is forgotten." },
      { title: "Measured in contracts", body: "Leads, quotes sent and accounts won, reported every month." },
    ],
    proofSlugs: ["najec-fmcg", "chris-global", "werunam"],
  },
  {
    slug: "professional-services",
    name: "Professional services",
    short: "Professional services",
    metaTitle: "Lead Generation for Professional Services Firms",
    metaDescription:
      "Lumixus helps consultancies, agencies and professional services firms stop relying on referrals, with positioning, search, LinkedIn ads and qualifying follow-up.",
    headline: "Stop waiting on referrals.",
    turn: "Build a pipeline you control.",
    intro:
      "You win most of the work you pitch. The problem is how few pitches you get. We make your expertise visible to the decision-makers who need it, and turn their interest into booked calls.",
    pains: [
      {
        title: "Referrals are your only channel",
        cost: "Great months and empty months, with no way to turn the tap on when you need to.",
      },
      {
        title: "Your expertise is invisible",
        cost: "Your best thinking lives in calls and proposals, not where buyers do their research.",
      },
      {
        title: "Prospects compare you on price",
        cost: "When buyers can't see why you're different, they shortlist on cost, and you lose margin.",
      },
      {
        title: "Enquiries go cold while you deliver",
        cost: "You're busy with clients, follow-up slips, and good leads quietly hire someone else.",
      },
    ],
    approach: [
      { title: "An offer worth enquiring about", body: "Clear positioning that shows who you help, what you solve and why you're the safer choice." },
      { title: "Show up where buyers research", body: "Search, content and LinkedIn campaigns that put your expertise in front of decision-makers." },
      { title: "Qualify before the call", body: "Enquiry forms and booking flows that filter out poor fits, so your calendar holds real prospects." },
      { title: "Follow-up that runs itself", body: "Automated replies and nurture emails that keep you top of mind while you deliver." },
    ],
    proofSlugs: ["scris-enterprise"],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
