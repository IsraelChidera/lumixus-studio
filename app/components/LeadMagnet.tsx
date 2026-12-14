import Container from "@/app/components/Elements/Container";
import { BracketLink, SectionLabel, TwoTone } from "@/app/components/Elements/Editorial";
import Lottie from "@/app/components/Lottie";
import AuditForm from "@/app/components/AuditForm";
import { BOOKING_URL } from "@/app/lib/site";

const AREAS = ["Visibility", "Conversion", "Speed", "Accessibility"];

// The free PageLens audit, offered mid-page to visitors who've seen the work
// but aren't ready to book a call. The ring is an illustration, labelled as such.
const LeadMagnet = () => (
  <section className="cv-auto py-24 sm:py-36 bg-ink" id="audit">
    <Container>
      <SectionLabel index="05" label="Free tool" caption="Free for everyone. Results in seconds." />

      <div className="crop mt-14 sm:mt-20 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-20 items-center p-8 sm:p-14">
        <div className="relative mx-auto w-full max-w-[340px]" data-reveal>
          <div className="absolute inset-[12%] rounded-full bg-primary/25 blur-3xl" aria-hidden="true" />
          <Lottie src="/lottie/score-ring.json" className="relative aspect-square w-full" label="Illustration of an audit score ring filling up" />
          <p className="mt-2 text-center font-mono text-[12px] uppercase tracking-[0.2em] text-white/45">Illustration</p>
        </div>

        <div>
          <TwoTone lead="Where are you losing leads?" turn="Find out free, in seconds." size="clamp(30px, 3.6vw, 48px)" />
          <p className="mt-6 text-white/55 text-[17px] leading-relaxed max-w-lg" data-reveal>
            Paste your URL and PageLens, our free audit tool, checks what stops visitors becoming leads: whether
            buyers can find you, how fast you load, how clearly you ask for the enquiry and whether everyone can use
            your site. You get fixes ranked by impact.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2" data-reveal>
            {AREAS.map((area) => (
              <li
                key={area}
                className="rounded-full border border-white/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white/55"
              >
                {area}
              </li>
            ))}
          </ul>
          <div className="mt-10" data-reveal>
            <AuditForm placement="section" />
            <p className="mt-5 text-[14px] text-white/45">
              Rather talk it through with a person?{" "}
              <BracketLink href={BOOKING_URL} external>Book a 30-minute call</BracketLink>
            </p>
          </div>
        </div>
      </div>
    </Container>
  </section>
);

export default LeadMagnet;
