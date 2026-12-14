import Container from "@/app/components/Elements/Container";
import { SectionLabel, TwoTone } from "@/app/components/Elements/Editorial";

const problems = [
  {
    title: "Work depends on referrals",
    cost: "When referrals slow down, so does revenue, and there's no other channel ready to pick up the slack.",
  },
  {
    title: "The website explains what, not why",
    cost: "Prospects can see what you do, but not why you're the safer choice, so they leave to compare.",
  },
  {
    title: "Your expertise is invisible",
    cost: "Your best thinking lives in calls and proposals, not where buyers do their research.",
  },
  {
    title: "Enquiries go quiet",
    cost: "No follow-up and no tracking, so nobody can say which leads turned into work.",
  },
];

const Problems = () => {
  return (
    <section className="cv-auto py-24 sm:py-36 bg-ink" id="problem">
      <Container>
        <SectionLabel index="01" label="The problem" caption="Most leaks aren't a traffic problem." />

        <div className="mt-14 sm:mt-20 grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-8 lg:gap-20 items-end">
          <TwoTone lead="Most service businesses don't have a lead problem." turn="They have a system problem." />
          <p className="text-white/55 text-[17px] leading-relaxed max-w-md" data-reveal>
            Good work and happy clients aren&apos;t enough when nothing connects your website, your content and your
            follow-up. These are the gaps we see most often.
          </p>
        </div>

        <ul className="mt-16 sm:mt-20 border-t border-white/10" data-stagger>
          {problems.map((p, i) => (
            <li
              key={p.title}
              data-stagger-item
              className="group grid sm:grid-cols-[80px_minmax(0,1fr)_minmax(0,1fr)] gap-2 sm:gap-8 items-baseline py-7 sm:py-9 border-b border-white/10"
            >
              <span className="font-mono text-[12px] text-white/35 group-hover:text-lilac transition-colors">
                0{i + 1}
              </span>
              <h3 className="text-[22px] sm:text-[26px] font-medium text-fog tracking-[-0.03em] leading-snug transition-transform duration-300 group-hover:translate-x-1">
                {p.title}
              </h3>
              <p className="text-white/50 text-[16px] leading-relaxed sm:text-right">{p.cost}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

export default Problems;
