import type { Metadata } from "next";
import Container from "@/app/components/Elements/Container";
import Checklist from "@/app/components/Checklist";
import { CHECKLIST, CHECKLIST_TOTAL } from "@/app/lib/checklist";
import { SITE_URL } from "@/app/lib/site";

const TITLE = "B2B Digital Presence Checklist: 30-Point Website & Lead Generation Audit";
const DESCRIPTION =
  "A free 30-point checklist for B2B service businesses. Score your message, website conversion, proof, Google visibility, lead follow-up and measurement in about ten minutes, and see what to fix first.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE_URL}/checklist` },
  openGraph: {
    title: `${TITLE} | Lumixus Studio`,
    description: DESCRIPTION,
    url: `${SITE_URL}/checklist`,
    type: "website",
  },
};

export default function ChecklistPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to audit your B2B digital presence",
    description: DESCRIPTION,
    totalTime: "PT10M",
    step: CHECKLIST.map((area, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: area.title,
      text: area.items.map((item) => item.text).join(" "),
    })),
  };

  return (
    <main className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="relative bg-dark overflow-hidden noise print:bg-white">
        <div className="absolute top-[-20%] right-[-10%] w-[560px] h-[560px] bg-primary/20 rounded-full blur-[150px] pointer-events-none print:hidden" />
        <Container className="relative z-10 pt-40 pb-16 sm:pb-20 print:pt-4 print:pb-4">
          <p className="text-[13px] font-semibold text-[#a7a9ff]">Free resource · about 10 minutes</p>
          <h1
            className="mt-5 font-bold text-white max-w-4xl print:text-text"
            style={{ fontSize: "clamp(38px, 5.6vw, 76px)", letterSpacing: "-0.04em", lineHeight: 1.02 }}
          >
            The B2B Digital Presence Checklist
          </h1>
          <p className="mt-6 text-white/60 text-[17px] sm:text-[19px] leading-relaxed max-w-2xl print:text-text/70">
            {CHECKLIST_TOTAL} yes-or-no checks that show whether your website, Google presence and follow-up are
            turning interest into enquiries, and which gap to close first. Your score updates as you go. No sign-up
            needed.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2 print:hidden">
            {CHECKLIST.map((area) => (
              <li key={area.id}>
                <a
                  href={`#area-${area.id}`}
                  className="inline-flex rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-[13px] text-white/75 hover:text-white hover:border-white/30 transition-colors"
                >
                  {area.title}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container>
          <Checklist />
          <p className="mt-16 pt-8 border-t border-border text-[13px] text-muted max-w-3xl leading-relaxed">
            Answer honestly: &ldquo;yes&rdquo; means it&apos;s true today, not planned. Your answers are saved only
            in this browser. They&apos;re sent to Lumixus Studio only if you ask us to email you your results.
          </p>
        </Container>
      </section>
    </main>
  );
}
