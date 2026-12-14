import Link from "next/link";
import { BOOKING_URL } from "@/app/lib/site";
import { MdArrowOutward } from "react-icons/md";
import Container from "@/app/components/Elements/Container";
import { SectionLabel, TwoTone } from "@/app/components/Elements/Editorial";

// The three offers are a path: diagnose, build, grow. Shown side by side so a
// buyer can compare them without clicking anything open.
const services = [
  {
    stage: "Start here",
    title: "Lead Growth Audit",
    bestFor: "Businesses that want to know where leads and money are leaking before spending more",
    timeline: "1–2 weeks",
    description:
      "We trace how buyers find you, what happens when they land and what happens after they enquire, then show you exactly where leads, and money, are being lost.",
    includes: [
      "Full PageLens scan & report",
      "Visibility & search review",
      "Ad account & spend review",
      "Landing page & conversion audit",
      "Lead follow-up review",
      "Prioritised plan to get more leads",
    ],
    note: "Fee credited if you go on to the full build",
    cta: "Ask about the audit",
    href: "#contact",
    featured: false,
  },
  {
    stage: "The core engine",
    title: "Lead Generation System",
    bestFor: "Businesses that need a steady flow of qualified leads, not more guesswork",
    timeline: "4–8 weeks",
    description:
      "We build the engine that brings leads in and stops them going cold: the offer, the pages, the campaigns and the follow-up, connected and tracked.",
    includes: [
      "Offer & messaging that sells",
      "High-converting landing & sales pages",
      "Ad campaign setup, where it fits",
      "Lead capture & qualifying forms",
      "CRM, instant follow-up & conversion tracking",
    ],
    note: "One-time project, fixed scope. Ad spend paid separately",
    cta: "Book a free pipeline review",
    href: BOOKING_URL,
    featured: true,
  },
  {
    stage: "Scale",
    title: "Ads & Growth Management",
    bestFor: "Businesses ready to put budget behind what works and grow month after month",
    timeline: "Monthly",
    description:
      "We run and optimise your ads, test your pages and grow your search presence every month, so leads keep coming and your cost per lead keeps falling.",
    includes: [
      "Ads management & optimisation",
      "Landing page & creative testing",
      "SEO & content",
      "Email nurture",
      "Monthly leads, cost-per-lead & revenue report",
    ],
    note: "Reviewed every month, ad spend billed separately",
    cta: "Ask about ads management",
    href: "#contact",
    featured: false,
  },
];

const Check = ({ featured }: { featured: boolean }) => (
  <svg
    className={`w-4 h-4 mt-[3px] flex-shrink-0 ${featured ? "text-lilac" : "text-primary"}`}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2.5}
    aria-hidden="true"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

// A light section: the first change of pace after the dark opening. The core
// offer stays dark, so it reads as the centre of the three.
const Services = () => {
  return (
    <section id="services" className="cv-auto py-24 sm:py-36 bg-fog text-ink">
      <Container>
        <SectionLabel tone="light" index="02" label="Ways to work" caption="Find the leaks. Build the engine. Scale." />

        <div className="mt-14 sm:mt-20 grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-8 lg:gap-20 items-end mb-14 sm:mb-20">
          <TwoTone tone="light" lead="Three ways to get more leads." turn="Start wherever you are." />
          <p className="text-ink/60 text-[17px] leading-relaxed max-w-md" data-reveal>
            Not sure where you&apos;re losing leads? Start with the audit. Ready for leads now? We build the engine,
            then run and scale it. Every engagement has a clear scope and is reported in leads, not likes.
          </p>
        </div>

        <ol className="grid lg:grid-cols-3 gap-5 items-stretch" data-stagger>
          {services.map((s, i) => {
            const f = s.featured;
            return (
              <li
                key={s.title}
                data-stagger-item
                className={`relative flex flex-col rounded-[24px] p-8 sm:p-9 transition-shadow duration-300 ${
                  f
                    ? "bg-ink text-fog shadow-[0_50px_120px_-50px_rgba(54,0,255,0.75)] lg:-my-4 lg:py-12"
                    : "bg-white ring-1 ring-ink/[0.08] hover:shadow-[0_30px_80px_-40px_rgba(25,21,51,0.35)]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <p className={`font-mono text-[11px] uppercase tracking-[0.2em] ${f ? "text-white/40" : "text-ink/45"}`}>
                    0{i + 1} <span className={`mx-1 ${f ? "text-white/20" : "text-ink/20"}`}>/</span> {s.stage}
                  </p>
                  {f && (
                    <span className="rounded-full bg-primary px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
                      Core
                    </span>
                  )}
                </div>
                <h3 className={`mt-6 text-[28px] font-medium tracking-[-0.03em] leading-tight ${f ? "text-fog" : "text-ink"}`}>
                  {s.title}
                </h3>
                <p className={`mt-4 text-[15px] leading-relaxed ${f ? "text-white/55" : "text-ink/60"}`}>{s.description}</p>

                <ul className="mt-7 space-y-3">
                  {s.includes.map((item) => (
                    <li key={item} className={`flex gap-3 text-[15px] ${f ? "text-white/80" : "text-ink/80"}`}>
                      <Check featured={f} />
                      {item}
                    </li>
                  ))}
                </ul>

                <dl
                  className={`mt-8 pt-6 border-t grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-[14px] ${
                    f ? "border-white/10" : "border-ink/10"
                  }`}
                >
                  <dt className={`font-mono text-[12px] uppercase tracking-wider pt-0.5 ${f ? "text-white/35" : "text-ink/40"}`}>
                    Timeline
                  </dt>
                  <dd className={`font-semibold ${f ? "text-fog" : "text-ink"}`}>{s.timeline}</dd>
                  <dt className={`font-mono text-[12px] uppercase tracking-wider pt-0.5 ${f ? "text-white/35" : "text-ink/40"}`}>
                    Best for
                  </dt>
                  <dd className={f ? "text-white/70" : "text-ink/70"}>{s.bestFor}</dd>
                </dl>

                <div className="mt-auto pt-8">
                  <p className={`text-[13px] mb-4 ${f ? "text-white/40" : "text-ink/45"}`}>{s.note}</p>
                  <Link
                    href={s.href}
                    {...(s.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors ${
                      f ? "bg-fog text-ink hover:bg-white" : "bg-ink/[0.06] text-ink hover:bg-primary hover:text-white"
                    }`}
                  >
                    {s.cta}
                    <MdArrowOutward aria-hidden="true" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
};

export default Services;
