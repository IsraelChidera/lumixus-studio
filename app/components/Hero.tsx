import Container from "@/app/components/Elements/Container";
import { BracketLink } from "@/app/components/Elements/Editorial";
import AuditForm from "@/app/components/AuditForm";
import ProofStrip from "@/app/components/ProofStrip";
import { BOOKING_URL } from "@/app/lib/site";

// One client's path from first sight to signed, with the channel we run at
// each step. It's an illustration, labelled EXAMPLE, never a real client.
const JOURNEY = [
  { label: "Watched your video ad", channel: "Video + Meta ads", time: "Mon 09:02" },
  { label: "Opened the landing page", channel: "Website", time: "09:03" },
  { label: "Sent an enquiry", channel: "Lead form", time: "09:07" },
  { label: "Got a reply in seconds", channel: "WhatsApp", time: "09:07" },
  { label: "Booked a strategy call", channel: "Calendar", time: "09:10" },
  { label: "Signed as a client", channel: "CRM", time: "Thu 11:30" },
];

// Hero for a client acquisition agency. The headline is the whole promise
// (everything it takes, one team), the paragraph names the services as means
// to one result, the free PageLens audit is the first step and a call is the
// fast lane. The journey card shows every channel working as one path.
const Hero = () => (
  <header className="paper relative isolate overflow-hidden border-b border-ink/10 bg-fog text-ink">
    <Container>
      <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 pt-32 sm:pt-36 lg:pt-40 pb-20 sm:pb-28">
        <div>
          <p className="fx-up flex items-center gap-3 font-mono text-[11px] sm:text-[12px] uppercase tracking-[0.16em] text-ink/70">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-primary" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Client acquisition studio · Lagos → worldwide
          </p>

          {/* The headline paints immediately: no entrance animation, so LCP isn't held back. */}
          <h1
            className="mt-7 font-semibold tracking-[-0.05em] text-ink"
            style={{ fontSize: "clamp(44px, 6vw, 88px)", lineHeight: 0.96 }}
          >
            Everything it takes to win clients.{" "}
            <span className="font-serif italic font-normal tracking-[-0.02em] text-[1.06em] text-primary">One team.</span>
          </h1>

          <p
            className="fx-up mt-7 max-w-[34rem] text-[17px] sm:text-[19px] leading-[1.55] text-ink/75"
            style={{ ["--d" as string]: "0.1s" }}
          >
            Strategy, websites, ads, video and follow-up, run together and judged by one number: the new clients
            they bring you.
          </p>

          <div className="fx-up mt-9 max-w-xl" style={{ ["--d" as string]: "0.2s" }}>
            <AuditForm id="hero-audit-url" buttonLabel="Find my lost leads" placement="hero" variant="light" />
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-ink/70">
              <span>Free PageLens audit. No sign-up.</span>
              <BracketLink href={BOOKING_URL} external tone="light">
                Or book a 30-minute strategy call
              </BracketLink>
            </div>
            <ProofStrip className="mt-5" tone="light" />
          </div>
        </div>

        {/* One client's journey (illustration) */}
        <figure className="fx-up relative" style={{ ["--d" as string]: "0.25s" }}>
          <div className="crop p-2.5" style={{ ["--crop-c" as string]: "rgba(25, 21, 51, 0.45)" }}>
          <div className="rounded-md bg-ink p-7 sm:p-8 text-fog">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-lilac">One client&apos;s journey</span>
              <span className="rounded-[3px] border border-lilac/60 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-lilac">
                Example
              </span>
            </div>
            <p className="mt-4 mb-7 font-serif text-[28px] leading-[1.1] text-white">
              From a scroll on Instagram to a <span className="italic text-lilac">signed client.</span>
            </p>
            <ol>
              {JOURNEY.map((step, i) => {
                const last = i === JOURNEY.length - 1;
                return (
                  <li key={step.label} className="flex gap-4">
                    <span className="flex flex-col items-center pt-1.5" aria-hidden="true">
                      <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${last ? "bg-white" : "bg-lilac"}`} />
                      {!last && <span className="mt-1 w-px flex-1 bg-lilac/30" />}
                    </span>
                    <span className={`flex flex-1 flex-wrap justify-between gap-x-3 gap-y-0.5 ${last ? "" : "pb-4"}`}>
                      <span className={`text-[15px] font-medium ${last ? "text-lilac" : "text-white"}`}>{step.label}</span>
                      <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-wide text-white/55">
                        {step.channel} · {step.time}
                      </span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
          </div>
          <figcaption className="mt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink/60">
            Every step is a channel we run. Nobody drops the hand-off.
          </figcaption>
        </figure>
      </div>
    </Container>
  </header>
);

export default Hero;
