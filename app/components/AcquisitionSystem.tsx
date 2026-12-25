import Container from "@/app/components/Elements/Container";
import { BracketLink, SectionLabel, TwoTone } from "@/app/components/Elements/Editorial";

// Every service we offer, grouped by the job it does on the way to a client.
// The order is the order we usually fix things in.
const STAGES = [
  {
    n: "01",
    title: "Strategy",
    goal: "Who to target, what to offer and why they should pick you.",
    services: ["Market & competitor research", "Positioning & offer", "Channel plan & budget"],
  },
  {
    n: "02",
    title: "Attention",
    goal: "Get in front of the buyers who can pay you.",
    services: ["Meta & Google ads", "Video editing & ad creative", "Content & SEO"],
  },
  {
    n: "03",
    title: "Conversion",
    goal: "Turn that attention into enquiries and booked calls.",
    services: ["Websites & landing pages", "Sales pages & lead forms", "Booking & CRM setup"],
  },
  {
    n: "04",
    title: "Follow-up & scale",
    goal: "Close more of them, then put budget behind what works.",
    services: ["Instant WhatsApp & email replies", "Testing & optimisation", "Monthly client report"],
  },
];

const AcquisitionSystem = () => (
  <section className="cv-auto bg-fog text-ink pb-24 sm:pb-32" id="system">
    <Container>
      <SectionLabel index="02" label="What we do" caption="Whatever your growth needs." tone="light" />
      <TwoTone
        className="mt-14 sm:mt-20 max-w-4xl"
        lead="One system to win clients."
        turn="Built in the order that brings them fastest."
        tone="light"
        size="clamp(34px, 4.4vw, 60px)"
      />

      <ol className="mt-14 grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4" data-stagger>
        {STAGES.map((s) => (
          <li key={s.n} className="border-b border-ink/15 py-8 pr-6" data-stagger-item>
            <span className="font-serif text-[60px] leading-none text-primary">{s.n}</span>
            <h3 className="mt-3 text-[25px] font-semibold tracking-[-0.035em]">{s.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-ink/75">{s.goal}</p>
            <ul className="mt-5 space-y-1.5 font-mono text-[12.5px] text-ink">
              {s.services.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[15px] text-ink/75">
          Need one piece on its own, like video editing, a landing page or one campaign? We do that too.
        </p>
        <BracketLink href="#contact" tone="light">
          Tell us what you need
        </BracketLink>
      </div>
    </Container>
  </section>
);

export default AcquisitionSystem;
