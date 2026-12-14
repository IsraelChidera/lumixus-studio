"use client";

import { useState } from "react";
import { MdArrowOutward } from "react-icons/md";
import Container from "@/app/components/Elements/Container";
import { faqs } from "@/app/lib/faqs";
import { BOOKING_URL } from "@/app/lib/site";
import { SectionLabel, TwoTone } from "@/app/components/Elements/Editorial";

const Faq = () => {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section id="faq" className="cv-auto py-24 sm:py-36 bg-ink">
      <Container>
        <SectionLabel index="08" label="FAQ" caption="Straight answers." />
        <div className="mt-14 sm:mt-20 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-20">
          {/* ── Header + direct line ─────────────────────────────── */}
          <div className="lg:sticky lg:top-32 self-start">
            <TwoTone lead="Questions buyers ask" turn="before they call." size="clamp(30px, 3.4vw, 46px)" />
            <p className="mt-6 text-white/55 text-[17px] leading-relaxed max-w-md" data-reveal>
              Straight answers on scope, cost, timelines and how we measure
              results.
            </p>

            <div className="crop mt-10 p-6 sm:p-7 max-w-md" data-reveal>
              <p className="text-[17px] font-bold text-fog tracking-tight">Have a question that isn&apos;t here?</p>
              <p className="mt-2 text-[15px] text-white/55 leading-relaxed">
                Ask it on a 30-minute call. If we&apos;re not the right fit, we&apos;ll tell you.
              </p>
              <a
                href={BOOKING_URL}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-fog hover:bg-white text-ink text-sm font-semibold px-5 py-3 transition-colors"
              >
                Book a pipeline review <MdArrowOutward aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* ── Questions ────────────────────────────────────────── */}
          <div className="border-t border-white/10">
            {faqs.map((faq, i) => {
              const isOpen = active === i;
              const panelId = `faq-panel-${i}`;
              return (
                <div key={faq.question} className="border-b border-white/10">
                  <h3>
                    <button
                      id={`faq-trigger-${i}`}
                      className="w-full flex items-start justify-between gap-6 py-7 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-lilac/50 rounded-lg group"
                      onClick={() => setActive(isOpen ? null : i)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                    >
                      <span
                        className={`text-[18px] sm:text-[20px] font-bold tracking-[-0.02em] leading-snug transition-colors ${
                          isOpen ? "text-fog" : "text-white/55 group-hover:text-fog"
                        }`}
                      >
                        {faq.question}
                      </span>
                      <span
                        className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
                          isOpen ? "bg-primary text-white rotate-45" : "bg-white/[0.06] text-fog"
                        }`}
                        aria-hidden="true"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16M4 12h16" />
                        </svg>
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                    hidden={!isOpen}
                    className="pb-8 pr-14"
                  >
                    <p className="text-[16px] text-white/55 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Faq;
