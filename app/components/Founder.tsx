import Image from "next/image";
import Container from "@/app/components/Elements/Container";
import { BracketLink } from "@/app/components/Elements/Editorial";
import { BUSINESS } from "@/app/lib/site";

// A person behind the system. B2B buyers hire people they trust, so this
// section breaks the grid on purpose: a tall portrait, a letter in the serif
// voice, and a name to talk to. Swap /founder.jpg for a final portrait.
const Founder = () => (
  <section id="founder" className="cv-auto py-24 sm:py-36 bg-ink-2 border-y border-white/[0.06]">
    <Container>
      <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-24 items-center">
        <figure className="relative max-w-[440px] w-full mx-auto lg:mx-0" data-reveal>
          <div className="relative z-10 aspect-[4/5] rounded-[24px] overflow-hidden ring-1 ring-white/10">
            <Image
              src="/founder.jpg"
              alt={`${BUSINESS.founder}, founder of ${BUSINESS.name}`}
              fill
              sizes="(max-width: 1024px) 90vw, 440px"
              className="object-cover object-[50%_30%]"
            />
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/70 to-transparent" aria-hidden="true" />
            <figcaption className="absolute left-5 bottom-5 right-5 flex items-end justify-between gap-4">
              <span>
                <span className="block text-[17px] font-bold tracking-[-0.02em] text-white">{BUSINESS.founder}</span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">
                  Founder · since {BUSINESS.foundingDate}
                </span>
              </span>
            </figcaption>
          </div>
          {/* Offset frame: the one deliberate break from the grid */}
          <div
            className="absolute -right-4 -bottom-4 w-full h-full rounded-[24px] border border-lilac/25 pointer-events-none hidden sm:block"
            aria-hidden="true"
          />
        </figure>

        <div>
          <p className="font-mono text-[12px] uppercase tracking-[0.28em] text-white/45" data-reveal>
            A note from the founder
          </p>
          <blockquote
            className="mt-8 font-serif text-fog tracking-[-0.01em]"
            style={{ fontSize: "clamp(28px, 3.2vw, 46px)", lineHeight: 1.12 }}
            data-reveal
          >
            &ldquo;Most of the websites I was asked to fix looked fine. They just didn&apos;t bring in work.{" "}
            <span className="italic text-white/50">
              The problem was never the design alone. Nobody had connected the site to the message, the content and the
              follow-up.&rdquo;
            </span>
          </blockquote>
          <div className="mt-10 space-y-5 text-white/60 text-[17px] leading-relaxed max-w-xl" data-reveal>
            <p>
              I started Lumixus in {BUSINESS.foundingDate} to build that connection: one system, planned and engineered
              by the same team, and judged by the enquiries it brings in.
            </p>
            <p>When you work with us, you talk to the people doing the work, me included.</p>
          </div>
          <div className="mt-10" data-reveal>
            <BracketLink href="#contact">Talk to me directly</BracketLink>
          </div>
        </div>
      </div>
    </Container>
  </section>
);

export default Founder;
