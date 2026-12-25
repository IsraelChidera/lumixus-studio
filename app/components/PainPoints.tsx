import Container from "@/app/components/Elements/Container";
import { SectionLabel, TwoTone } from "@/app/components/Elements/Editorial";

// The core argument: a business hires a vendor per channel, each reports its
// own metric, and nobody owns new clients. Lumixus owns the whole path.
const VENDORS = [
  { who: "Ad agency", metric: "clicks and impressions" },
  { who: "Web designer", metric: "a site that launched" },
  { who: "Video editor", metric: "files delivered" },
  { who: "Social media manager", metric: "posts this month" },
  { who: "Your sales follow-up", metric: "\u201cwe\u2019ll call them back\u201d" },
];

const PainPoints = () => (
  <section className="cv-auto bg-fog text-ink py-24 sm:py-32" id="problem">
    <Container>
      <SectionLabel index="01" label="The problem" caption="Nobody owns the result." tone="light" />

      <div className="mt-14 sm:mt-20 grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 items-start">
        <div>
          <TwoTone lead="Five vendors." turn="Zero new clients." tone="light" size="clamp(40px, 4.8vw, 68px)" />
          <p className="mt-7 max-w-md text-[17px] sm:text-[18px] leading-relaxed text-ink/75" data-reveal>
            Each one did their job. The ads got clicks, the site went live, the videos got posted. But nobody owned
            the only result that pays you: a new client.
          </p>
        </div>

        <div className="overflow-hidden rounded-md border border-ink/15 bg-white" data-reveal>
          <ul>
            {VENDORS.map((v) => (
              <li
                key={v.who}
                className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-ink/10 px-6 py-[18px]"
              >
                <span className="text-[16px] font-semibold">{v.who}</span>
                <span className="font-mono text-[13px] text-ink/60">
                  reports: <span className="line-through">{v.metric}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-3 bg-primary px-6 py-5 text-white">
            <span className="text-[18px] font-semibold">Lumixus Studio</span>
            <span className="font-mono text-[13px]">reports: new clients, cost per client</span>
          </div>
        </div>
      </div>
    </Container>
  </section>
);

export default PainPoints;
