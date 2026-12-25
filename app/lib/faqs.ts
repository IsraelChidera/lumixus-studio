// Shared by the FAQ section and the FAQPage structured data in layout.tsx,
// so the visible answers and the schema can never drift apart.
export type FaqItem = { question: string; answer: string };

export const faqs: FaqItem[] = [
  {
    question: "Who do you work with?",
    answer:
      "B2B service businesses - consultancies, agencies, HR and recruitment, IT and tech services, logistics, and other firms that sell to other businesses. If one new client is worth a meaningful amount to you and you want more of them than referrals bring in, we're likely a fit.",
  },
  {
    question: "We already have a website and run some marketing. Can you still help?",
    answer:
      "Yes, and that's usually where we start. The question isn't whether you have a website or ads, it's whether they bring in leads. Run your site through PageLens for free, or start with the Growth Audit and we'll show you where leads and money are leaking before you commit to anything bigger.",
  },
  {
    question: "Do you run ads?",
    answer:
      "Yes. We plan, set up, manage and optimise paid campaigns, and build the landing pages they send people to, so the clicks you pay for turn into enquiries. Ad spend is paid by you directly to the platform, kept separate from our fees, and we report on leads and cost per lead, not clicks.",
  },
  {
    question: "Do you do video editing and content?",
    answer:
      "Yes. We edit ad videos, short-form content and the creative your campaigns run on, and plan the content that keeps you in front of buyers. It's made to bring in enquiries, so we judge it on leads and clients, not views alone. You can hire us for video on its own or as part of a bigger engagement.",
  },
  {
    question: "How is this different from hiring a web designer, an ads freelancer, a video editor or a content agency?",
    answer:
      "Each of them owns one piece, and none of them owns the result. We run the whole path from getting seen to signed client: strategy, ads, video, websites and landing pages, search, lead capture and follow-up. That's why we can report on leads, cost per lead and clients won, not just traffic.",
  },
  {
    question: "How much does it cost?",
    answer:
      "It depends on scope, so we price after the audit, not before. A Client Acquisition System is a one-time, fixed-scope project. Growth Partner is a monthly engagement. Single services, like video editing or one landing page, are quoted on their own. Any advertising spend is paid directly by you and kept separate from our fees.",
  },
  {
    question: "How long until we see results?",
    answer:
      "A Client Acquisition System usually launches in four to eight weeks. Paid campaigns can start bringing in enquiries soon after launch, while search and content build over months, and B2B sales cycles add time on top. We won't promise lead numbers we can't stand behind - we agree the measures with you up front and report against them every month.",
  },
  {
    question: "How do you measure success?",
    answer:
      "By what makes you money: qualified leads, cost per lead, booked calls, proposals and, where you share the data, clients won and revenue. Traffic and engagement are tracked too, but only as early signals, not as the result.",
  },
  {
    question: "What does the first conversation involve?",
    answer:
      "A 30-minute call about how your business wins clients today, where leads are being lost, and what a realistic next step looks like. No pitch deck. If we're not the right fit, we'll say so.",
  },
];
