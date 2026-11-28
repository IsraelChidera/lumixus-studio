// The B2B Digital Presence Checklist: 30 yes/no checks in six areas. Shared by
// the /checklist page and the lead it sends, so the score a visitor sees and
// the one that lands in the Leads sheet are worked out the same way.

export type ChecklistArea = {
  id: string;
  title: string;
  /** Why this area matters to winning clients - shown with the results */
  why: string;
  /** Which Lumixus offer fixes gaps here */
  fix: string;
  items: { id: string; text: string }[];
};

export const CHECKLIST: ChecklistArea[] = [
  {
    id: "message",
    title: "Message & positioning",
    why: "If a buyer can't tell in seconds who you help and why you're the safer choice, nothing further down the page gets read.",
    fix: "Positioning and messaging, part of the Client Acquisition System",
    items: [
      { id: "m1", text: "A first-time visitor can tell within five seconds who you serve and what problem you solve." },
      { id: "m2", text: "Your homepage headline names an outcome for the client, not just a service (\"we do web design\")." },
      { id: "m3", text: "You explain why you're a safer choice than the alternatives, including doing nothing." },
      { id: "m4", text: "Each core service has its own page: who it's for, what's included and what happens next." },
      { id: "m5", text: "Your website, LinkedIn and Google profile describe the business the same way." },
    ],
  },
  {
    id: "conversion",
    title: "Conversion path",
    why: "Interested visitors leave when the next step is unclear, slow or asks too much too soon.",
    fix: "Conversion-focused website, part of the Client Acquisition System",
    items: [
      { id: "c1", text: "Every page has one obvious next step: book a call, request a quote or start an audit." },
      { id: "c2", text: "Your enquiry form asks only what you need to qualify a lead (seven fields or fewer)." },
      { id: "c3", text: "Visitors who aren't ready to talk have a lower-commitment option, like a guide or checklist." },
      { id: "c4", text: "The site loads quickly on a phone and nothing breaks or overlaps on mobile." },
      { id: "c5", text: "Visitors can reach you the way they prefer: form, email, phone or WhatsApp, or a booking link." },
    ],
  },
  {
    id: "proof",
    title: "Trust & proof",
    why: "B2B buyers are spending real money and putting their own reputation on the line. Proof is what lets them justify choosing you.",
    fix: "Case-study pages and proof, part of the Client Acquisition System",
    items: [
      { id: "p1", text: "At least one case study shows a client's problem, what you did and what changed." },
      { id: "p2", text: "Testimonials name a real person, their role and their company." },
      { id: "p3", text: "You show named clients or logos you can stand behind if a prospect asks." },
      { id: "p4", text: "Your About page shows the real people behind the business." },
      { id: "p5", text: "There are no broken pages, placeholder text, outdated dates or dead links." },
    ],
  },
  {
    id: "visibility",
    title: "Search & Google visibility",
    why: "Buyers check Google before they reply to you. If you're hard to find or your details don't match, you lose trust you never knew you had.",
    fix: "Search & Authority Growth, through the Pipeline Growth Retainer",
    items: [
      { id: "v1", text: "You have a verified Google Business Profile with the right categories, services and hours." },
      { id: "v2", text: "Your business name, phone number and location match exactly on your site and every profile." },
      { id: "v3", text: "You've received at least one new Google review in the last 90 days." },
      { id: "v4", text: "Each service page targets a search phrase your buyers actually use." },
      { id: "v5", text: "Your site is connected to Google Search Console and shows no indexing errors." },
    ],
  },
  {
    id: "followup",
    title: "Lead handling & follow-up",
    why: "Most lost deals aren't lost to competitors. They go cold because nobody followed up quickly enough.",
    fix: "CRM and follow-up automation, part of the Client Acquisition System",
    items: [
      { id: "f1", text: "Every enquiry gets a personal reply within one business day." },
      { id: "f2", text: "New enquiries land in one place (a CRM or a shared sheet), not scattered across inboxes." },
      { id: "f3", text: "Leads who don't book a call get at least two follow-ups." },
      { id: "f4", text: "People who enquire get an instant confirmation telling them what happens next." },
      { id: "f5", text: "You stay in touch with past enquiries and clients through updates, a newsletter or check-ins." },
    ],
  },
  {
    id: "measurement",
    title: "Measurement",
    why: "Without tracking you can't tell which channel brings clients, so budget goes to whatever feels busiest.",
    fix: "Tracking and monthly pipeline reporting",
    items: [
      { id: "x1", text: "Form submissions and bookings are tracked as conversions in your analytics." },
      { id: "x2", text: "You know which channel each enquiry came from." },
      { id: "x3", text: "You track qualified leads, not just traffic and followers." },
      { id: "x4", text: "You review website and lead numbers at least once a month." },
      { id: "x5", text: "You know roughly how many enquiries it takes to win one client." },
    ],
  },
];

export const CHECKLIST_TOTAL = CHECKLIST.reduce((n, a) => n + a.items.length, 0);

export type Answer = "yes" | "no";
export type Answers = Record<string, Answer | undefined>;

export type Band = { min: number; title: string; summary: string };

// Highest threshold first.
export const BANDS: Band[] = [
  {
    min: 24,
    title: "Ready to scale",
    summary:
      "Your foundations are strong. The next gains come from more qualified traffic and steady optimisation, not a rebuild.",
  },
  {
    min: 14,
    title: "Solid base, missing pieces",
    summary:
      "The basics are there, but specific gaps are costing you enquiries. Fixing the weakest area first usually makes the biggest difference.",
  },
  {
    min: 0,
    title: "Leaking leads",
    summary:
      "Your digital presence is probably losing people who were ready to talk. Start with your message and conversion path before spending on traffic.",
  },
];

export const bandFor = (score: number) => BANDS.find((b) => score >= b.min) ?? BANDS[BANDS.length - 1];

export type AreaScore = { id: string; title: string; score: number; max: number; gaps: string[] };

export function scoreChecklist(answers: Answers) {
  const areas: AreaScore[] = CHECKLIST.map((area) => ({
    id: area.id,
    title: area.title,
    max: area.items.length,
    score: area.items.filter((i) => answers[i.id] === "yes").length,
    gaps: area.items.filter((i) => answers[i.id] === "no").map((i) => i.text),
  }));
  const score = areas.reduce((n, a) => n + a.score, 0);
  const answered = CHECKLIST.flatMap((a) => a.items).filter((i) => answers[i.id]).length;
  // Weakest areas first; ties keep checklist order.
  const weakest = [...areas].filter((a) => a.score < a.max).sort((a, b) => a.score / a.max - b.score / b.max);
  return { score, answered, areas, weakest, band: bandFor(score) };
}
