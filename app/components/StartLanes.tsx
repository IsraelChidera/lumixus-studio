import Link from "next/link";
import Container from "@/app/components/Elements/Container";
import { SectionLabel, TwoTone } from "@/app/components/Elements/Editorial";
import { BOOKING_URL, PAGELENS_URL } from "@/app/lib/site";

// The three ways to start, side by side: the free audit for people not ready
// to talk, the contact form (just below) for people who'd rather write, and
// the 30-minute call for people ready now.
const LANES = [
  {
    tag: "Not ready to talk",
    title: "Run a free lead audit",
    body: "Paste your URL. PageLens shows what stops visitors becoming leads, ranked by impact.",
    cta: "Open PageLens",
    href: PAGELENS_URL,
    tone: "bg-ink",
  },
  {
    tag: "Prefer to write",
    title: "Send us a message",
    body: "Tell us what you need in the form below. We reply personally within one business day.",
    cta: "Go to the form",
    href: "#contact",
    tone: "bg-ink-2",
  },
  {
    tag: "Ready now",
    title: "Book a 30-minute call",
    body: "Pick a time. We look at how you win clients today and the first moves we\u2019d make.",
    cta: "Pick a time",
    href: BOOKING_URL,
    tone: "bg-primary",
  },
];

const StartLanes = () => (
  <section className="cv-auto bg-ink pt-24 sm:pt-36" id="start">
    <Container>
      <SectionLabel index="07" label="Start here" caption="Pick the way that suits you." />
      <TwoTone
        className="mt-14 sm:mt-20 max-w-4xl"
        lead="Three ways in."
        turn="No pitch deck in any of them."
        size="clamp(36px, 4.8vw, 68px)"
      />

      <ul className="mt-14 grid gap-px overflow-hidden rounded-md border border-lilac/25 bg-lilac/25 lg:grid-cols-3">
        {LANES.map((lane) => {
          const external = lane.href.startsWith("http");
          return (
            <li key={lane.title} className={lane.tone}>
              <Link
                href={lane.href}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                className="group flex h-full flex-col gap-3.5 p-8 sm:p-9 text-fog"
              >
                <span className="font-mono text-[12px] uppercase tracking-[0.12em] text-white/75">{lane.tag}</span>
                <span className="text-[27px] font-semibold leading-[1.05] tracking-[-0.04em] text-white">{lane.title}</span>
                <span className="text-[15px] leading-relaxed text-white/80">{lane.body}</span>
                <span className="mt-2 font-mono text-[13px] text-white">
                  <span className="text-white/50">[</span> {lane.cta}{" "}
                  <span className="inline-block transition-transform group-hover:translate-x-1" aria-hidden="true">
                    →
                  </span>{" "}
                  <span className="text-white/50">]</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </Container>
  </section>
);

export default StartLanes;
