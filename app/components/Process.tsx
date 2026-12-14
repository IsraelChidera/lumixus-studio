import Container from "@/app/components/Elements/Container";
import { SectionLabel, TwoTone } from "@/app/components/Elements/Editorial";

// The first 90 days, so a buyer knows what happens and when before they
// sign. Timings are typical, not promised; the footnote says so.
const firstNinety = [
  { when: "Day 1", what: "PageLens scan and a diagnosis call: where your leads are leaking today." },
  { when: "Week 2", what: "Your lead growth plan, with targets for leads and cost per lead agreed together." },
  { when: "Weeks 3–8", what: "Pages, campaigns, tracking and follow-up go live, quick wins first." },
  { when: "Every month", what: "A report on leads, cost per lead and calls booked, checked against your PageLens baseline." },
  { when: "Day 90", what: "A full review: what to scale, what to cut, and where to put the next dollar." },
];

const steps = [
  {
    title: "Diagnose",
    duration: "Weeks 1–2",
    description:
      "A PageLens scan plus a review of where your leads come from today, where they're lost, and what each new client is worth to you.",
    output: "Lead Growth Audit report",
  },
  {
    title: "Plan",
    duration: "Weeks 2–3",
    description:
      "Who to target, what to offer them and which channels will reach them fastest: ads, search, outreach or all three.",
    output: "Lead growth plan",
  },
  {
    title: "Launch",
    duration: "Weeks 3–8",
    description:
      "Landing pages, campaigns, lead capture, tracking and follow-up, built and switched on, with you reviewing at every stage.",
    output: "Live lead engine",
  },
  {
    title: "Scale",
    duration: "Ongoing",
    description:
      "We test, optimise and put more budget behind what works, and report every month on leads, cost per lead and clients won.",
    output: "Monthly leads & revenue report",
  },
];

// Steps sit in the four corners, clockwise from top left, so the eye goes
// round the cycle the same way the dot does. Placement is pure CSS grid, so
// each step and the cycle render once for every screen size.
const placement = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-3 lg:row-start-2",
  "lg:col-start-1 lg:row-start-2",
];

const Step = ({ i }: { i: number }) => {
  const step = steps[i];
  const side = i === 0 || i === 3 ? "left" : "right";
  return (
    <div className={`crop relative p-6 sm:p-7 ${placement[i]}`} data-stagger-item>
      {/* Connector towards the centre frame (desktop) */}
      <svg
        className={`hidden lg:block absolute top-[38%] w-16 h-2 ${side === "left" ? "left-full" : "right-full rotate-180"}`}
        viewBox="0 0 64 8"
        fill="none"
        aria-hidden="true"
      >
        <line x1="0" y1="4" x2="58" y2="4" stroke="rgba(255,255,255,0.25)" strokeWidth="1" pathLength={1} data-draw />
        <circle cx="60" cy="4" r="3" stroke="rgba(255,255,255,0.4)" fill="#191533" />
      </svg>
      <p className="font-mono text-[12px] text-white/40">
        <span className="text-lilac">0{i + 1}</span> <span className="mx-1 text-white/20">·</span> {step.duration}
      </p>
      <h3 className="mt-4 text-[26px] font-medium text-fog tracking-[-0.03em]">{step.title}</h3>
      <p className="mt-2 text-white/55 text-[15px] leading-relaxed">{step.description}</p>
      <p className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-white/60">
        <span className="w-1.5 h-1.5 rounded-full bg-lilac" aria-hidden="true" />
        {step.output}
      </p>
    </div>
  );
};

const Cycle = () => {
  const nodes = steps.map((s, i) => {
    const angle = (-90 + i * 90) * (Math.PI / 180);
    return { name: s.title, x: 50 + 36 * Math.cos(angle), y: 50 + 36 * Math.sin(angle) };
  });
  return (
    <div
      className="relative mx-auto w-full max-w-[400px] rounded-[48%_48%_28px_28px/36%_36%_28px_28px] ring-1 ring-white/15 bg-gradient-to-b from-ink-2 to-ink overflow-hidden sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:row-span-2 mb-5 lg:mb-0"
      data-reveal
    >
      <div className="relative aspect-square m-6 sm:m-8">
        <div className="absolute inset-[10%] rounded-full bg-primary/20 blur-3xl" aria-hidden="true" />
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" aria-hidden="true">
          <circle cx="50" cy="50" r="36" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="0.4" />
          <circle
            cx="50"
            cy="50"
            r="36"
            fill="none"
            stroke="#a7a9ff"
            strokeWidth="0.6"
            strokeLinecap="round"
            pathLength={1}
            transform="rotate(-90 50 50)"
            data-draw
          />
        </svg>
        {/* The dot that travels the cycle */}
        <div className="orbit-dot absolute inset-0" aria-hidden="true">
          <span className="absolute left-1/2 top-[14%] -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_16px_4px_rgba(167,169,255,0.8)]" />
        </div>
        {nodes.map((n) => (
          <span
            key={n.name}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink border border-white/15 px-3 py-1.5 font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-fog"
            style={{ left: `${n.x}%`, top: `${n.y}%` }}
          >
            {n.name}
          </span>
        ))}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Your</p>
          <p className="mt-1 text-[18px] sm:text-[22px] font-medium text-fog tracking-tight leading-tight">
            pipeline
          </p>
        </div>
      </div>
      {/* Name plate */}
      <div className="bg-fog text-ink text-center px-6 py-5 rounded-t-[50%_40%]">
        <p className="text-[17px] font-medium tracking-tight">The Lead Engine</p>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-ink/55">Powered by PageLens · One team, end to end</p>
      </div>
    </div>
  );
};

const Process = () => {
  return (
    <section id="process" className="cv-auto py-24 sm:py-36 bg-ink relative overflow-hidden">
      <Container className="relative z-10">
        <SectionLabel index="04" label="The Lead Engine" caption="A plan before a single dollar of spend." />

        <div className="mt-14 sm:mt-20 mb-14 sm:mb-20 grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-8 lg:gap-20 items-end">
          <TwoTone lead="The Lumixus Lead Engine." turn="Four stages, powered by PageLens." />
          <p className="text-white/55 text-[17px] leading-relaxed max-w-md" data-reveal>
            Every engagement starts with a PageLens scan of where you&apos;re losing leads, and every monthly report
            measures against it. You always know what you&apos;re getting, and when.
          </p>
        </div>

        {/* Cycle first, then the steps in order; on desktop the steps move to the four corners */}
        <div
          className="grid sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_400px_minmax(0,1fr)] gap-5 lg:gap-x-16 lg:gap-y-24 items-center"
          data-stagger
        >
          <Cycle />
          {steps.map((s, i) => (
            <Step key={s.title} i={i} />
          ))}
        </div>

        {/* What the first 90 days look like */}
        <div className="mt-24 sm:mt-32">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h3 className="text-[26px] sm:text-[32px] font-medium tracking-[-0.03em] text-fog" data-reveal>
              Your first 90 days
            </h3>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/40" data-reveal>
              Typical timeline · Lead Generation System
            </p>
          </div>
          <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-5 border-t border-white/10" data-stagger>
            {firstNinety.map((m, i) => (
              <li
                key={m.when}
                data-stagger-item
                className={`relative pt-8 pb-6 pr-6 ${i > 0 ? "lg:border-l lg:pl-6" : ""} border-white/10`}
              >
                <span className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-lilac shadow-[0_0_12px_rgba(167,169,255,0.8)]" aria-hidden="true" />
                <p className="font-mono text-[12px] uppercase tracking-[0.16em] text-lilac">{m.when}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-white/65">{m.what}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl text-[13px] leading-relaxed text-white/40">
            Timings depend on scope and how quickly we get access and approvals. Results depend on your market, offer
            and budget, so we agree targets with you up front and never promise lead numbers we can&apos;t stand behind.
          </p>
        </div>
      </Container>
    </section>
  );
};

export default Process;
