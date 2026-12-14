import Container from "@/app/components/Elements/Container";
import { BOOKING_URL } from "@/app/lib/site";
import { BracketLink, SectionLabel, TwoTone } from "@/app/components/Elements/Editorial";

// "Why Lumixus" as a straight comparison: buyers have usually tried an agency
// before, so the clearest case is what's different this time.
const rows = [
  {
    topic: "What you get",
    typical: "A website, a batch of posts, or ads nobody watches",
    lumixus: "A lead engine: ads, pages, search and follow-up working together",
  },
  {
    topic: "Who runs it",
    typical: "Split between a designer, an ads freelancer and a content writer",
    lumixus: "One team, end to end, so no lead falls between vendors",
  },
  {
    topic: "What gets reported",
    typical: "Traffic, likes and impressions",
    lumixus: "Leads, cost per lead, booked calls and clients won",
  },
  {
    topic: "Your ad budget",
    typical: "Set up once, then left running",
    lumixus: "Tested and optimised; money moves to what brings in leads",
  },
  {
    topic: "After launch",
    typical: "Handover, then silence",
    lumixus: "Monthly testing, optimisation and a pipeline review",
  },
  {
    topic: "How leads are handled",
    typical: "A contact form that lands in an inbox",
    lumixus: "Qualifying form, instant alert, auto-reply and a pipeline sheet or CRM",
  },
];

const Cross = () => (
  <svg className="w-4 h-4 mt-[3px] flex-shrink-0 text-white/25" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
  </svg>
);

const Tick = () => (
  <svg className="w-4 h-4 mt-[3px] flex-shrink-0 text-lilac" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
);

const WhyLumixus = () => {
  return (
    <section className="cv-auto py-24 sm:py-36 bg-ink" id="why">
      <Container>
        <SectionLabel index="06" label="Why Lumixus" caption="Judged by leads, not likes." />

        <div className="mt-14 sm:mt-20 mb-12 sm:mb-16 grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-8 lg:gap-20 items-end">
          <TwoTone lead="Most agencies sell activity." turn="We're paid to bring you leads." />
          <p className="text-white/55 text-[17px] leading-relaxed max-w-md" data-reveal>
            If you&apos;ve paid an agency before and couldn&apos;t tell what it brought in, this is the difference.
          </p>
        </div>

        {/* One always-displayed wrapper carries the reveal, so neither layout can be left hidden */}
        <div data-reveal>
        {/* Desktop: three-column comparison */}
        <div className="hidden md:block">
          <table className="w-full text-left border-collapse">
            <caption className="sr-only">Lumixus compared with a typical agency</caption>
            <thead>
              <tr className="font-mono text-[11px] uppercase tracking-[0.2em]">
                <th scope="col" className="w-[22%] pb-5 font-normal text-white/35">
                  <span className="sr-only">Topic</span>
                </th>
                <th scope="col" className="w-[36%] pb-5 pr-8 font-normal text-white/35">
                  Typical agency
                </th>
                <th scope="col" className="w-[42%] pb-5 pl-8 font-normal text-lilac border-l border-white/10">
                  Lumixus
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.topic} className="group border-t border-white/10 align-top">
                  <th scope="row" className="py-7 pr-8 text-[16px] font-semibold text-fog">
                    {r.topic}
                  </th>
                  <td className="py-7 pr-8 text-[15px] text-white/40">
                    <span className="flex gap-3">
                      <Cross />
                      {r.typical}
                    </span>
                  </td>
                  <td className="py-7 pl-8 text-[15px] text-fog border-l border-white/10 transition-colors group-hover:bg-primary/[0.07]">
                    <span className="flex gap-3">
                      <Tick />
                      {r.lumixus}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile: one card per topic */}
        <ul className="md:hidden space-y-4">
          {rows.map((r) => (
            <li key={r.topic} className="rounded-2xl ring-1 ring-white/10 p-5">
              <p className="text-[15px] font-semibold text-fog">{r.topic}</p>
              <p className="mt-3 flex gap-3 text-[14px] text-white/40">
                <Cross />
                <span>
                  <span className="sr-only">Typical agency: </span>
                  {r.typical}
                </span>
              </p>
              <p className="mt-2 flex gap-3 text-[14px] text-fog">
                <Tick />
                <span>
                  <span className="sr-only">Lumixus: </span>
                  {r.lumixus}
                </span>
              </p>
            </li>
          ))}
        </ul>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <p className="text-white/50 text-[15px]">
            Want to see where your business is losing leads, and money? Start with a free review.
          </p>
          <BracketLink href={BOOKING_URL} external>Book a free pipeline review</BracketLink>
        </div>
      </Container>
    </section>
  );
};

export default WhyLumixus;
