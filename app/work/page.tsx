import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MdArrowOutward } from "react-icons/md";
import Container from "@/app/components/Elements/Container";
import Button from "@/app/components/Elements/Button";
import BeforeAfter from "@/app/components/BeforeAfter";
import { EVIDENCE_LABEL, projects, visibleResults } from "@/app/lib/projects";
import { screens } from "@/app/lib/screens";
import { SITE_URL, BOOKING_URL, PAGELENS_URL } from "@/app/lib/site";

export const metadata: Metadata = {
  title: "Client Work & Case Studies",
  description:
    "Before-and-after case studies from Lumixus Studio: a B2B repositioning for an FMCG distributor, a donation-first redesign for a children's cancer charity, and WeRunAm, our own quote-first logistics platform.",
  alternates: { canonical: `${SITE_URL}/work` },
  openGraph: {
    title: "Client Work & Case Studies | Lumixus Studio",
    description:
      "Before-and-after client transformations: what each business started with, what we built, and what changed.",
    url: `${SITE_URL}/work`,
    type: "website",
  },
};

export default function WorkPage() {
  const flagships = projects.filter((p) => p.flagship && p.caseStudy);
  const others = projects.filter((p) => !flagships.includes(p));

  return (
    <main className="bg-white">
      {/* ── Header ─────────────────────────────────────────────── */}
      <section className="relative bg-dark overflow-hidden noise">
        <div className="absolute top-[-20%] right-[-10%] w-[560px] h-[560px] bg-primary/20 rounded-full blur-[150px] pointer-events-none" />
        <Container className="relative z-10 pt-40 pb-20 sm:pb-24">
          <p className="text-[13px] font-semibold text-[#a7a9ff]">Selected work</p>
          <h1
            className="mt-5 font-bold text-white max-w-4xl"
            style={{ fontSize: "clamp(40px, 6vw, 80px)", letterSpacing: "-0.04em", lineHeight: 1.02 }}
          >
            What changed when marketing started bringing in business.
          </h1>
          <p className="mt-6 text-white/60 text-[17px] sm:text-[19px] leading-relaxed max-w-2xl">
            Each story shows where the business started, what we changed and why, and what happened next. Every
            result is labelled with where it came from, so you know what you&apos;re looking at.
          </p>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[13px] text-white/55">
            {Object.entries(EVIDENCE_LABEL).map(([key, label]) => (
              <li key={key} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#a7a9ff]" />
                <span className="text-white/80 font-medium">{label}</span>
                {key === "public" && "– check it on the live or archived site"}
                {key === "client-reported" && "– shared by the client from their own data"}
                {key === "our-records" && "– a delivery fact from our project files"}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ── Flagship transformations ───────────────────────────── */}
      <section className="py-16 sm:py-24">
        <Container>
          <ol className="space-y-24 sm:space-y-32">
            {flagships.map((project, i) => {
              const study = project.caseStudy!;
              const results = visibleResults(project.results);
              return (
                <li key={project.slug}>
                  <article>
                    <div className="grid lg:grid-cols-[minmax(0,1fr)_420px] gap-8 lg:gap-16 items-end mb-10">
                      <div>
                        <p className="flex flex-wrap items-center text-[13px] text-muted">
                          <span className="font-semibold text-primary tabular-nums">0{i + 1}</span>
                          <span className="mx-2">·</span>
                          {project.sector}
                          {project.kind === "in-house" && (
                            <span className="ml-3 rounded-full bg-[#fbe9dc] text-[#a3480a] px-2 py-0.5 text-[11px] font-semibold">
                              Our product
                            </span>
                          )}
                        </p>
                        <h2
                          className="mt-3 font-bold text-text"
                          style={{ fontSize: "clamp(30px, 4vw, 52px)", letterSpacing: "-0.035em", lineHeight: 1.05 }}
                        >
                          {project.name}
                        </h2>
                        <p className="mt-4 text-[17px] text-text/70 leading-relaxed max-w-2xl">{project.tagline}.</p>
                      </div>
                      {results.length > 0 && (
                        <dl className="grid grid-cols-2 gap-4">
                          {results.slice(0, 2).map((r) => (
                            <div key={r.label} className="rounded-2xl bg-surface ring-1 ring-border p-5">
                              <dt className="sr-only">{r.label}</dt>
                              <dd>
                                <span className="block font-bold text-text text-[30px] tracking-[-0.04em] leading-none">
                                  {r.value}
                                </span>
                                <span className="block mt-2 text-[13px] text-text/70 leading-snug">{r.label}</span>
                                <span className="block mt-2 text-[11px] font-semibold text-primary">
                                  {EVIDENCE_LABEL[r.source as keyof typeof EVIDENCE_LABEL]}
                                </span>
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </div>

                    <BeforeAfter before={study.before} after={study.after} name={project.name} priority={i === 0} />

                    <div className="mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-8 border-t border-border">
                      <p className="text-[15px] text-muted max-w-xl">
                        {study.startingPoint[0]}
                      </p>
                      <Button href={`/work/${project.slug}`} variant="primary">
                        Read the full case study
                      </Button>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* ── More work ──────────────────────────────────────────── */}
      {others.length > 0 && (
        <section className="py-16 sm:py-24 bg-surface">
          <Container>
            <h2
              className="font-bold text-text mb-10"
              style={{ fontSize: "clamp(28px, 3.4vw, 44px)", letterSpacing: "-0.035em", lineHeight: 1.05 }}
            >
              More projects
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {others.map((p) => {
                const img = screens[p.slug]?.desktop ?? p.image;
                const lead = visibleResults(p.results)[0];
                return (
                  <Link key={p.slug} href={`/work/${p.slug}`} className="group rounded-2xl overflow-hidden bg-white block card-glow">
                    <div className="relative aspect-[4/3]" style={{ backgroundColor: p.tint }}>
                      {img ? (
                        <Image
                          src={img}
                          alt={`${p.name} website`}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className={`transition-transform duration-500 group-hover:scale-[1.03] ${
                            p.imageStyle === "mockup" ? "object-contain p-6" : "object-cover object-top"
                          }`}
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center p-8">
                          <p className="font-bold text-text/80 text-[28px] tracking-[-0.03em] text-center">{p.name}</p>
                        </div>
                      )}
                    </div>
                    <div className="p-6">
                      <p className="flex items-center gap-2 text-[13px] text-muted">
                        {p.sector}
                        {p.kind === "in-house" && (
                          <span className="rounded-full bg-[#fbe9dc] text-[#a3480a] px-2 py-0.5 text-[11px] font-semibold">
                            Our product
                          </span>
                        )}
                      </p>
                      <h3 className="mt-1 text-lg font-bold text-text leading-tight">{p.name}</h3>
                      <p className="mt-2 text-sm text-text/70 leading-relaxed">{p.tagline}</p>
                      {lead && (
                        <p className="mt-4 text-sm font-semibold text-text">
                          {lead.value} <span className="font-normal text-text/70">{lead.label}</span>
                        </p>
                      )}
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
                        View project <MdArrowOutward />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </Container>
        </section>
      )}

      {/* ── CTA ────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-24">
        <Container>
          <div className="grid lg:grid-cols-[minmax(0,1fr)_auto] gap-8 items-end">
            <div>
              <h2
                className="font-bold text-text max-w-3xl"
                style={{ fontSize: "clamp(28px, 3.6vw, 48px)", letterSpacing: "-0.035em", lineHeight: 1.05 }}
              >
                Want to know what your before-and-after could look like?
              </h2>
              <p className="mt-4 text-muted text-[16px] max-w-xl leading-relaxed">
                Book a free 30-minute pipeline review, or run a free PageLens audit and see where your site is losing
                leads today.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button href={BOOKING_URL} target="_blank" rel="noopener noreferrer" variant="primary">
                Book a free pipeline review
              </Button>
              <Button href={PAGELENS_URL} target="_blank" rel="noopener" variant="outline" icon={false}>
                Get a free lead audit
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
