import Link from "next/link";
import { MdArrowOutward } from "react-icons/md";
import { BOOKING_URL } from "@/app/lib/site";
import Container from "@/app/components/Elements/Container";
import { SectionLabel, TwoTone } from "@/app/components/Elements/Editorial";

// The three offers are a path: diagnose, build, scale. Shown side by side so
// a buyer can compare them without clicking anything open. The build offer
// is the one we lead with, so its button books a call directly; the others
// usually start with questions, so they go to the contact form.
const offers = [
  {
    stage: "Start here",
    time: "1–2 weeks",
    title: "Growth Audit",
    description:
      "We review your offer, website, ads, content and follow-up, then hand you a ranked plan to win more clients.",
    includes: ["Strategy & offer review", "Website & funnel audit", "Ad account & creative review", "Follow-up review"],
    note: "Fee credited if you go on to the build",
    cta: "Ask about the audit",
    href: "#contact",
    featured: false,
  },
  {
    stage: "Build",
    time: "4–8 weeks",
    title: "Client Acquisition System",
    description:
      "The whole engine, built and connected: strategy, pages, campaigns, video creative and instant follow-up.",
    includes: [
      "Positioning & offer",
      "Website or landing pages",
      "Ad campaigns & video creative",
      "CRM, tracking & instant follow-up",
    ],
    note: "One-time project, fixed scope",
    cta: "Book a strategy call",
    href: BOOKING_URL,
    featured: true,
  },
  {
    stage: "Scale",
    time: "Monthly",
    title: "Growth Partner",
    description: "We run it with you every month, so new clients keep coming and each one costs you less.",
    includes: [
      "Ads management & testing",
      "Video editing & content",
      "SEO & page improvements",
      "Monthly client & cost report",
    ],
    note: "Reviewed every month",
    cta: "Ask about monthly growth",
    href: "#contact",
    featured: false,
  },
];

const Services = () => (
  <section className="paper cv-auto border-y border-ink/10 bg-fog text-ink py-24 sm:py-32" id="offers">
    <Container>
      <SectionLabel index="03" label="Offers" caption="Ad spend is always billed separately." tone="light" />
      <TwoTone
        className="mt-14 sm:mt-20"
        lead="Diagnose. Build."
        turn="Scale."
        tone="light"
        size="clamp(34px, 4.4vw, 60px)"
      />

      <ul className="mt-14 grid gap-6 lg:grid-cols-3" data-stagger>
        {offers.map((o) => {
          const f = o.featured;
          const external = o.href.startsWith("http");
          return (
            <li
              key={o.title}
              data-stagger-item
              className={`flex flex-col rounded-md border p-8 transition-transform duration-200 hover:-translate-y-1 ${
                f ? "border-primary bg-primary text-white" : "border-ink/15 bg-white text-ink"
              }`}
            >
              <div className="flex justify-between gap-3 font-mono text-[12px] uppercase tracking-[0.1em]">
                <span>{o.stage}</span>
                <span className={f ? "text-white/80" : "text-ink/60"}>{o.time}</span>
              </div>
              <h3 className="mt-8 text-[29px] font-semibold leading-[1.05] tracking-[-0.04em]">{o.title}</h3>
              <p className={`mt-3 text-[15px] leading-relaxed ${f ? "text-white/85" : "text-ink/75"}`}>{o.description}</p>
              <ul
                className={`mt-6 space-y-1.5 border-t pt-5 font-mono text-[12.5px] ${
                  f ? "border-white/30" : "border-ink/15"
                }`}
              >
                {o.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <p className={`mb-4 text-[13px] ${f ? "text-white/80" : "text-ink/60"}`}>{o.note}</p>
                <Link
                  href={o.href}
                  {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                  className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors ${
                    f ? "bg-white text-ink hover:bg-fog" : "bg-ink/[0.06] text-ink hover:bg-primary hover:text-white"
                  }`}
                >
                  {o.cta}
                  <MdArrowOutward aria-hidden="true" />
                </Link>
              </div>
            </li>
          );
        })}
      </ul>
    </Container>
  </section>
);

export default Services;
