import Container from "@/app/components/Elements/Container";
import { SectionLabel, TwoTone } from "@/app/components/Elements/Editorial";

// The pains buyers name on first calls, in their words, each tied to what it
// costs them. No leads, no clients; no clients, no revenue.
const problems = [
  {
    title: "Nobody is finding you",
    cost: "Buyers search, scroll and compare every day. If you don't show up, your competitor gets the call, even when you're better.",
  },
  {
    title: "Your income depends on referrals",
    cost: "Some months are full, others are silent. You can't plan, hire or grow on a maybe.",
  },
  {
    title: "Your ads spend money, not make it",
    cost: "The budget goes every month, clicks go up, and nobody can tell you which ad brought in a paying client.",
  },
  {
    title: "Visitors look, then leave",
    cost: "People land on your page and never enquire, because nothing gives them a reason to act today.",
  },
  {
    title: "Leads come in, then go cold",
    cost: "Slow replies and no follow-up, so the leads you paid for end up hiring someone else.",
  },
];

const Problems = () => {
  return (
    <section className="cv-auto py-24 sm:py-36 bg-ink" id="problem">
      <Container>
        <SectionLabel index="01" label="The problem" caption="No leads, no revenue." />

        <div className="mt-14 sm:mt-20 grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-8 lg:gap-20 items-end">
          <TwoTone lead="Good businesses don't stall for lack of skill." turn="They stall for lack of leads." />
          <p className="text-white/55 text-[17px] leading-relaxed max-w-md" data-reveal>
            When your pipeline is unpredictable, so is your revenue. If any of these sound familiar, you&apos;re
            leaving clients, and money, on the table.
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
