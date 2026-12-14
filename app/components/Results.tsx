import Link from "next/link";
import Container from "@/app/components/Elements/Container";
import { projects, EVIDENCE_LABEL } from "@/app/lib/projects";

// A full-bleed change of pace: four numbers, huge. Every figure is read from
// projects.ts and only "client-reported" results qualify, so this band can
// never show a claim that the case studies themselves don't stand behind.
const picks = ["rdj-estates", "najec-fmcg", "scris-enterprise", "chris-global"];

const stats = picks.flatMap((slug) => {
  const project = projects.find((p) => p.slug === slug);
  const result = project?.results.find((r) => r.source === "client-reported");
  if (!project || !result) return [];
  // "+58%" → prefix "+", number 58, suffix "%"
  const m = result.value.match(/^([^\d]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!m) return [];
  return [{ slug, client: project.name, prefix: m[1], number: m[2], suffix: m[3], label: result.label }];
});

const Results = () => (
  <section className="cv-auto relative overflow-hidden bg-primary text-white py-24 sm:py-32" aria-labelledby="results-title">
    {/* Ring texture, echoing the brand mark */}
    <div
      className="absolute -right-[15%] -top-[40%] w-[900px] h-[900px] rounded-full pointer-events-none opacity-60"
      style={{
        background:
          "repeating-radial-gradient(circle at center, transparent 0 59px, rgba(255,255,255,0.07) 59px 60px)",
        maskImage: "radial-gradient(circle at center, black 20%, transparent 70%)",
        WebkitMaskImage: "radial-gradient(circle at center, black 20%, transparent 70%)",
      }}
      aria-hidden="true"
    />

    <Container className="relative">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <h2
          id="results-title"
          className="font-serif italic font-normal tracking-[-0.02em] leading-[1] max-w-[18ch]"
          style={{ fontSize: "clamp(34px, 4.6vw, 64px)" }}
          data-reveal
        >
          What changed after launch, in our clients&apos; words.
        </h2>
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/60 sm:text-right" data-reveal>
          {EVIDENCE_LABEL["client-reported"]} · from their own data
        </p>
      </div>

      <ul className="mt-16 sm:mt-24 grid sm:grid-cols-2 lg:grid-cols-4 border-t border-white/25" data-stagger>
        {stats.map((s, i) => (
          <li
            key={s.slug}
            data-stagger-item
            className={`pt-8 pb-4 sm:pr-8 ${i > 0 ? "lg:border-l lg:pl-8" : ""} ${i % 2 === 1 ? "sm:border-l sm:pl-8 lg:pl-8" : ""} border-white/25`}
          >
            <p
              className="font-bold tracking-[-0.06em] leading-[0.85] tabular-nums"
              style={{ fontSize: "clamp(64px, 6.6vw, 112px)" }}
            >
              <span className="text-white/60">{s.prefix}</span>
              <span data-count={s.number}>{s.number}</span>
              <span className="text-white/60">{s.suffix}</span>
            </p>
            <p className="mt-6 text-[16px] leading-snug text-white/85 max-w-[22ch]">{s.label}</p>
            <Link
              href={`/work/${s.slug}`}
              className="mt-4 inline-block font-mono text-[11px] uppercase tracking-[0.18em] text-white/55 hover:text-white transition-colors"
            >
              {s.client} ↗
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  </section>
);

export default Results;
