import Container from "@/app/components/Elements/Container";
import { BracketLink } from "@/app/components/Elements/Editorial";
import AuditForm from "@/app/components/AuditForm";

const CHECKS = [
  { label: "Conversion & UX", note: "Calls to action, forms, trust" },
  { label: "SEO", note: "Titles, structure, indexing" },
  { label: "Performance", note: "Load speed, Core Web Vitals" },
  { label: "Accessibility", note: "Contrast, labels, keyboard" },
];

// Hero for a sales page: the headline sells the outcome, the free PageLens
// audit is the main action, and a call is the fallback. On large screens an
// illustrated scan sits beside it. The scan is CSS only, decorative, and
// labelled as an illustration, so it never passes for real results.
const Hero = () => (
  <header className="relative isolate overflow-hidden bg-ink">
    {/* Backdrop: brand glow over a faint grid that fades out at the edges */}
    <div className="hero-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
    <div
      className="hero-glow pointer-events-none absolute -top-40 left-1/2 -z-10 h-[620px] w-[1100px] -translate-x-1/2 rounded-full"
      aria-hidden="true"
    />
    <div
      className="pointer-events-none absolute bottom-0 inset-x-0 -z-10 h-40 bg-gradient-to-b from-transparent to-ink"
      aria-hidden="true"
    />

    <Container>
      <div className="grid items-center gap-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 pt-28 sm:pt-36 lg:pt-[min(10rem,18svh)] pb-20 sm:pb-28">
        {/* Copy and the action */}
        <div>
          <a
            href="#hero-audit-url"
            className="fx-up group inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-1.5 pr-4 text-[13px] text-white/70 backdrop-blur hover:border-lilac/40 hover:text-white transition-colors"
          >
            <span className="whitespace-nowrap rounded-full bg-primary px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-white">
              Free tool
            </span>
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="pulse-ring absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="sm:hidden">Audit any website in seconds</span>
            <span className="hidden sm:inline">PageLens audits any website in seconds</span>
          </a>

          {/* The headline paints immediately: no entrance animation, so LCP isn't held back. */}
          <h1
            className="mt-7 font-medium tracking-[-0.04em] text-fog"
            style={{ fontSize: "clamp(40px, 5.6vw, 76px)", lineHeight: 1.0 }}
          >
            <span className="block [text-wrap:balance]">Find out why your website</span>
            <span className="block [text-wrap:balance]">
              isn&apos;t{" "}
              <span className="hero-shine font-serif italic font-normal tracking-[-0.015em] text-[1.06em]">
                winning clients.
              </span>
            </span>
          </h1>

          <p
            className="fx-up mt-6 sm:mt-7 max-w-[34rem] text-[16px] sm:text-[18px] leading-[1.6] text-white/60"
            style={{ ["--d" as string]: "0.1s" }}
          >
            Paste your URL and get a free audit of your site&apos;s UX, SEO, accessibility and performance, with
            clear fixes ranked by impact. Then, if you want, we&apos;ll build them for you.
          </p>

          <div className="fx-up mt-8 sm:mt-10 max-w-xl" style={{ ["--d" as string]: "0.2s" }}>
            <div className="hero-form relative rounded-[28px] p-2 sm:p-2.5">
              <AuditForm id="hero-audit-url" buttonLabel="Get my free audit" placement="hero" variant="hero" />
            </div>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-white/50">
              {["100% free", "No sign-up", "Results in seconds"].map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-lilac" fill="none" aria-hidden="true">
                    <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div
            className="fx-up mt-9 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-white/45"
            style={{ ["--d" as string]: "0.3s" }}
          >
            <span>Rather talk it through?</span>
            <BracketLink href="#contact">Book a free 30-minute pipeline review</BracketLink>
          </div>
        </div>

        {/* Illustrated scan (large screens only, decorative) */}
        <figure className="fx-up relative hidden lg:block" style={{ ["--d" as string]: "0.25s" }}>
          <div className="absolute -inset-6 rounded-[40px] bg-primary/20 blur-3xl" aria-hidden="true" />
          <div className="hero-float relative rounded-2xl border border-white/10 bg-ink-2/80 shadow-[0_30px_80px_-20px_rgba(54,0,255,0.45)] backdrop-blur-xl">
            {/* Browser chrome */}
            <div className="flex items-center gap-3 border-b border-white/[0.07] px-4 py-3">
              <div className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              </div>
              <div className="flex-1 truncate rounded-md bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-white/45">
                pagelens.lumixus-studio.com
              </div>
            </div>

            {/* Page being scanned */}
            <div className="relative overflow-hidden px-5 pt-5 pb-4" aria-hidden="true">
              <div className="space-y-2.5">
                <div className="h-3 w-2/3 rounded bg-white/[0.12]" />
                <div className="h-2 w-full rounded bg-white/[0.06]" />
                <div className="h-2 w-5/6 rounded bg-white/[0.06]" />
                <div className="mt-4 grid grid-cols-3 gap-2">
                  <div className="h-14 rounded-lg bg-white/[0.05]" />
                  <div className="h-14 rounded-lg bg-white/[0.05]" />
                  <div className="h-14 rounded-lg bg-white/[0.05]" />
                </div>
              </div>
              <div className="scan-beam absolute inset-x-0 top-0 h-16" />
            </div>

            {/* Checks ticking off */}
            <ul className="space-y-1 border-t border-white/[0.07] p-3">
              {CHECKS.map((check, i) => (
                <li
                  key={check.label}
                  className="scan-row flex items-center gap-3 rounded-lg px-3 py-2.5"
                  style={{ ["--i" as string]: i }}
                >
                  <span className="scan-icon relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15">
                    <span className="scan-spin absolute inset-0 rounded-full border-2 border-transparent border-t-lilac" />
                    <svg viewBox="0 0 16 16" className="scan-tick h-3 w-3 text-white" fill="none" aria-hidden="true">
                      <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="flex-1">
                    <span className="block text-[14px] font-medium text-fog">{check.label}</span>
                    <span className="block text-[12px] text-white/40">{check.note}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between border-t border-white/[0.07] px-5 py-3.5">
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/40">Fixes ranked by impact</span>
              <span className="scan-done rounded-full bg-primary/90 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white">
                Report ready
              </span>
            </div>
          </div>

          {/* Floating badge */}
          <div className="hero-float-2 absolute -right-6 -top-7 rounded-xl border border-white/10 bg-ink/90 px-4 py-3 shadow-2xl backdrop-blur-xl" aria-hidden="true">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">4 areas checked</p>
            <p className="mt-0.5 text-[14px] font-medium text-fog">Clear, prioritised fixes</p>
          </div>

          <figcaption className="mt-5 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-white/35">
            Illustration of a PageLens scan
          </figcaption>
        </figure>
      </div>
    </Container>
  </header>
);

export default Hero;
