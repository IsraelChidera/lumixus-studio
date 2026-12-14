import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SITE_URL, BOOKING_URL, PAGELENS_URL } from "@/app/lib/site";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MdArrowOutward } from "react-icons/md";
import Container from "@/app/components/Elements/Container";
import Button from "@/app/components/Elements/Button";
import BeforeAfter from "@/app/components/BeforeAfter";
import {
  EVIDENCE_LABEL,
  getProjectBySlug,
  getRelatedProjects,
  projects,
  visibleResults,
  type Project,
  type Result,
} from "@/app/lib/projects";
import { screens } from "@/app/lib/screens";
import GalleryCarousel from "@/app/components/GalleryCarousel";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const lead = visibleResults(project.results)[0];
  const description = project.caseStudy
    ? `${project.tagline}. ${lead ? `${lead.label}: ${lead.value} (${EVIDENCE_LABEL[lead.source as keyof typeof EVIDENCE_LABEL].toLowerCase()}).` : ""} The challenge, strategy, build and results.`
    : project.tagline;
  return {
    title: `${project.name} Case Study`,
    description,
    alternates: { canonical: `${SITE_URL}/work/${project.slug}` },
    openGraph: {
      title: `${project.name} Case Study | Lumixus Studio`,
      description,
      url: `${SITE_URL}/work/${project.slug}`,
      type: "article",
    },
  };
}

// ── Small building blocks ─────────────────────────────────────────────────────

const Label = ({ children }: { children: ReactNode }) => (
  <span className="section-label inline-flex">
    <span className="w-1 h-1 rounded-full bg-primary" />
    {children}
  </span>
);

/** A numbered chapter: sticky label on the left, content on the right. */
const Chapter = ({ n, title, children }: { n: string; title: string; children: ReactNode }) => (
  <section className="grid lg:grid-cols-[260px_minmax(0,1fr)] gap-6 lg:gap-16 py-14 sm:py-16 border-t border-border">
    <div className="lg:sticky lg:top-28 self-start">
      <p className="text-[13px] font-semibold text-primary tabular-nums">{n}</p>
      <h2 className="mt-2 font-bold text-text text-[26px] sm:text-[30px] tracking-[-0.03em] leading-tight">{title}</h2>
    </div>
    <div className="min-w-0">{children}</div>
  </section>
);

const Bullets = ({ items }: { items: string[] }) => (
  <ul className="space-y-4">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-3 text-[17px] text-text/80 leading-[1.65]">
        <span className="flex-shrink-0 mt-[11px] w-1.5 h-1.5 rounded-full bg-primary/50" />
        {item}
      </li>
    ))}
  </ul>
);

const ResultCard = ({ result, dark = false }: { result: Result; dark?: boolean }) => (
  <div className={`rounded-2xl p-6 ${dark ? "bg-white/[0.06] ring-1 ring-white/10" : "bg-surface ring-1 ring-border"}`}>
    <p
      className={`font-bold tracking-[-0.04em] leading-none ${dark ? "text-white" : "text-text"}`}
      style={{ fontSize: "clamp(30px, 3.4vw, 46px)" }}
    >
      {result.value}
    </p>
    <p className={`mt-3 text-[15px] leading-snug ${dark ? "text-white/70" : "text-text/75"}`}>{result.label}</p>
    <p className={`mt-4 text-[12px] font-semibold ${dark ? "text-[#a7a9ff]" : "text-primary"}`}>
      {EVIDENCE_LABEL[result.source as keyof typeof EVIDENCE_LABEL]}
    </p>
  </div>
);

/** Live-site button, or an honest pointer to the archive when the client's domain is down. */
const SiteLink = ({ project }: { project: Project }) => {
  if (!project.link) return null;
  if (project.liveStatus === "offline") {
    return project.archiveUrl ? (
      <div className="flex flex-col items-start gap-2">
        <Button href={project.archiveUrl} target="_blank" rel="noopener noreferrer" variant="outline-dark">
          View the archived site
        </Button>
        <p className="text-[12px] text-white/40">The client&apos;s domain is currently offline.</p>
      </div>
    ) : null;
  }
  return (
    <Button href={project.link} target="_blank" rel="noopener noreferrer" variant="outline-dark">
      Visit the live site
    </Button>
  );
};

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project.relatedSlugs);
  const results = visibleResults(project.results);
  const study = project.caseStudy;
  // A live link is the one reliable signal that this was a website project.
  // Everything else (gallery framing, tool labeling, the CTA below) adapts off it,
  // so branding-only or social-only work doesn't inherit web-specific framing.
  const isWebProject = Boolean(project.link);
  // Non-web work leads with its curated gallery asset rather than `image`,
  // which isn't guaranteed to be hero-shaped for brand-only projects.
  // A fresh high-resolution capture (app/lib/screens.ts) beats older assets.
  const featuredImage =
    screens[project.slug]?.desktop ??
    (isWebProject ? project.image || project.gallery?.[0] : project.gallery?.[0] || project.image);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/work` },
      { "@type": "ListItem", position: 3, name: project.name, item: `${SITE_URL}/work/${project.slug}` },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative bg-dark overflow-hidden noise">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/15 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-[-15%] left-[-10%] w-[400px] h-[400px] bg-accent/10 rounded-full blur-[140px] pointer-events-none" />

        <Container className="relative z-10 pt-40 pb-16 sm:pb-20">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-white/40 hover:text-white/80 text-sm font-medium transition-colors mb-12 group"
          >
            <svg
              className="w-4 h-4 transition-transform group-hover:-translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            All client work
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-xs font-semibold text-[#a7a9ff]">{study ? "Case study" : "Project"} · {project.sector}</span>
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium text-white/60 bg-white/8 border border-white/12 px-3 py-1.5 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <h1
                className="font-bold text-white leading-[1.04] tracking-tight max-w-3xl"
                style={{ fontSize: "clamp(40px, 6vw, 72px)", letterSpacing: "-0.03em" }}
              >
                {project.name}
              </h1>
              <p
                className="text-white/60 mt-5 max-w-2xl leading-relaxed"
                style={{ fontSize: "clamp(17px, 1.6vw, 20px)" }}
              >
                {project.tagline}
              </p>
            </div>
            <SiteLink project={project} />
          </div>

          {study && results.length > 0 && (
            <div className={`mt-14 grid gap-4 ${results.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
              {results.map((r) => (
                <ResultCard key={r.label} result={r} dark />
              ))}
            </div>
          )}
        </Container>
      </section>

      {study ? (
        <>
          {/* ── Summary + facts ─────────────────────────────────── */}
          <section className="bg-white pt-16 sm:pt-20">
            <Container>
              <div className="grid lg:grid-cols-[minmax(0,1fr)_380px] gap-10 lg:gap-16">
                <div>
                  <Label>The short version</Label>
                  <p
                    className="mt-5 text-text font-medium leading-[1.45] tracking-[-0.015em]"
                    style={{ fontSize: "clamp(20px, 2vw, 26px)" }}
                  >
                    {study.summary}
                  </p>
                </div>
                <dl className="rounded-2xl bg-surface ring-1 ring-border p-6 sm:p-7 grid gap-5 self-start">
                  {study.facts.map((f) => (
                    <div key={f.label}>
                      <dt className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted">{f.label}</dt>
                      <dd className="mt-1 text-[15px] font-medium text-text">{f.value}</dd>
                    </div>
                  ))}
                  {project.stack.length > 0 && (
                    <div>
                      <dt className="text-[12px] font-semibold uppercase tracking-[0.1em] text-muted">Tools</dt>
                      <dd className="mt-1 text-[15px] font-medium text-text">{project.stack.join(", ")}</dd>
                    </div>
                  )}
                </dl>
              </div>
            </Container>
          </section>

          {/* ── Before / after ──────────────────────────────────── */}
          <section className="bg-white py-16 sm:py-20">
            <Container>
              <div className="rounded-[28px] bg-surface p-6 sm:p-10">
                <Label>The transformation</Label>
                <div className="mt-8">
                  <BeforeAfter before={study.before} after={study.after} name={project.name} priority />
                </div>
              </div>
            </Container>
          </section>

          {/* ── The story, chapter by chapter ───────────────────── */}
          <div className="bg-white pb-8">
            <Container>
              <Chapter n="01" title="Where they started">
                <Bullets items={study.startingPoint} />
              </Chapter>

              <Chapter n="02" title="What success had to look like">
                <ol className="grid sm:grid-cols-2 gap-4">
                  {study.objectives.map((o, i) => (
                    <li key={o} className="rounded-2xl ring-1 ring-border p-5">
                      <span className="text-[13px] font-semibold text-primary tabular-nums">Goal {i + 1}</span>
                      <p className="mt-2 text-[16px] text-text/85 leading-relaxed">{o}</p>
                    </li>
                  ))}
                </ol>
              </Chapter>

              <Chapter n="03" title="The strategy">
                <div className="space-y-8">
                  {study.strategy.map((s) => (
                    <div key={s.title}>
                      <h3 className="text-[19px] font-bold text-text tracking-[-0.02em]">{s.title}</h3>
                      <p className="mt-2 text-[17px] text-text/75 leading-[1.7]">{s.body}</p>
                    </div>
                  ))}
                </div>
              </Chapter>

              <Chapter n="04" title="What we built">
                <ol className="relative border-l border-border ml-2 space-y-10">
                  {study.execution.map((step) => (
                    <li key={step.title} className="pl-8 relative">
                      <span className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full bg-white border-2 border-primary" />
                      <h3 className="text-[19px] font-bold text-text tracking-[-0.02em]">{step.title}</h3>
                      <p className="mt-2 text-[17px] text-text/75 leading-[1.7]">{step.body}</p>
                      {step.items && (
                        <ul className="mt-4 flex flex-wrap gap-2">
                          {step.items.map((item) => (
                            <li key={item} className="rounded-full bg-surface ring-1 ring-border px-3.5 py-1.5 text-[13px] font-medium text-text/80">
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ol>
              </Chapter>

              <Chapter n="05" title="Results, and how to read them">
                {results.length > 0 && (
                  <div className={`grid gap-4 ${results.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
                    {results.map((r) => (
                      <ResultCard key={r.label} result={r} />
                    ))}
                  </div>
                )}
                <div className="mt-6 rounded-2xl bg-primary/[0.05] ring-1 ring-primary/10 p-6">
                  <p className="text-[13px] font-semibold text-primary">How these were measured</p>
                  <p className="mt-2 text-[16px] text-text/80 leading-[1.7]">{study.measurement}</p>
                </div>
              </Chapter>

              <Chapter n="06" title="What we learned">
                <div className="grid sm:grid-cols-3 gap-4">
                  {study.lessons.map((l) => (
                    <div key={l.title} className="rounded-2xl bg-surface p-6">
                      <h3 className="text-[17px] font-bold text-text tracking-[-0.02em] leading-snug">{l.title}</h3>
                      <p className="mt-2 text-[15px] text-text/70 leading-relaxed">{l.body}</p>
                    </div>
                  ))}
                </div>
              </Chapter>
            </Container>
          </div>

          {/* ── Client quote ────────────────────────────────────── */}
          {study.quote && (
            <section className="bg-white pb-16">
              <Container>
                <figure className="rounded-[28px] bg-dark p-8 sm:p-14 relative overflow-hidden">
                  <div className="absolute -right-24 -bottom-24 w-[420px] h-[420px] rounded-full bg-primary/25 blur-[100px] pointer-events-none" aria-hidden="true" />
                  <blockquote
                    className="relative text-white font-bold tracking-[-0.025em] max-w-4xl"
                    style={{ fontSize: "clamp(22px, 2.6vw, 34px)", lineHeight: 1.25 }}
                  >
                    &ldquo;{study.quote.text}&rdquo;
                  </blockquote>
                  <figcaption className="relative mt-8 text-white/60 text-[15px]">
                    <span className="text-white font-semibold">{study.quote.name}</span>, {study.quote.role}
                  </figcaption>
                </figure>
              </Container>
            </section>
          )}
        </>
      ) : (
        <>
          {/* ── Featured image (only when available) ────────────── */}
          {featuredImage && (
            <section className="bg-surface py-16">
              <Container>
                <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl shadow-dark/10">
                  <Image
                    src={featuredImage}
                    alt={project.name}
                    fill
                    priority
                    sizes="(max-width: 1300px) 91vw, 1300px"
                    className={isWebProject ? "object-cover object-top" : "object-contain bg-white p-8"}
                  />
                </div>
              </Container>
            </section>
          )}

          {/* ── Project details ──────────────────────────────────── */}
          <section className="py-20 bg-white">
            <Container>
              <div className="max-w-4xl mx-auto">
                {/* Meta strip */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 pb-16 border-b border-border">
                  <div>
                    <p className="text-xs font-semibold text-muted tracking-widest uppercase mb-3">Scope</p>
                    <ul className="space-y-1.5">
                      {project.scope.map((s) => (
                        <li key={s} className="text-sm font-medium text-text">
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {project.stack.length > 0 && (
                    <div>
                      <p className="text-xs font-semibold text-muted tracking-widest uppercase mb-3">Tools</p>
                      <ul className="space-y-1.5">
                        {project.stack.map((s) => (
                          <li key={s} className="text-sm font-medium text-text">
                            {s}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="col-span-2">
                    <p className="text-xs font-semibold text-muted tracking-widest uppercase mb-3">Results</p>
                    <ul className="space-y-2.5">
                      {results.map((r) => (
                        <li key={r.label} className="flex items-start gap-2.5 text-sm font-medium text-text">
                          <span className="flex-shrink-0 mt-[3px] w-4 h-4 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          </span>
                          <span>
                            <span className="font-bold">{r.value}</span> {r.label}
                            <span className="block text-[12px] text-muted font-normal mt-0.5">
                              {EVIDENCE_LABEL[r.source as keyof typeof EVIDENCE_LABEL]}
                            </span>
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Gallery — only renders when images are available */}
                {project.gallery && project.gallery.length > 0 && (
                  <div className="mb-16">
                    <Label>{isWebProject ? "Gallery" : "Brand Assets"}</Label>
                    <div className="mt-4">
                      <GalleryCarousel images={project.gallery} name={project.name} fit={isWebProject ? "cover" : "contain"} />
                    </div>
                  </div>
                )}

                <div className="mb-16">
                  <Label>The Problem</Label>
                  <p className="text-[17px] text-text/75 leading-[1.75] mt-5">{project.problem}</p>
                </div>

                <div className="mb-16">
                  <Label>What We Found</Label>
                  <ul className="mt-5 space-y-3">
                    {project.discovery.map((d) => (
                      <li key={d} className="flex items-start gap-3 text-[17px] text-text/75 leading-[1.6]">
                        <span className="flex-shrink-0 mt-[9px] w-1.5 h-1.5 rounded-full bg-primary/40" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-16">
                  <Label>What We Built</Label>
                  <div className="grid sm:grid-cols-2 gap-3 mt-5">
                    {project.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3 bg-surface border border-border rounded-xl p-4">
                        <span className="flex-shrink-0 mt-[3px] w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                        </span>
                        <p className="text-sm font-medium text-text">{feature}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label>Our Approach</Label>
                  <p className="text-[17px] text-text/75 leading-[1.75] mt-5">{project.process}</p>
                </div>
              </div>
            </Container>
          </section>
        </>
      )}

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-white">
        <Container>
          <div className="rounded-[28px] bg-dark relative overflow-hidden p-10 sm:p-16 noise">
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[420px] h-[420px] bg-primary/20 rounded-full blur-[110px] pointer-events-none" />
            <div className="relative z-10 grid lg:grid-cols-[minmax(0,1fr)_auto] gap-8 items-end">
              <div>
                <p className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-4">
                  {study ? `Built with our ${study.offer}` : "Next step"}
                </p>
                <h2
                  className="font-bold text-white tracking-tight max-w-2xl"
                  style={{ fontSize: "clamp(26px, 3.2vw, 42px)", letterSpacing: "-0.03em", lineHeight: 1.1 }}
                >
                  {study ? study.ctaLine : "Want a website that brings in business like this?"}
                </h2>
                <p className="mt-4 text-white/55 text-[15px] max-w-lg leading-relaxed">
                  A free 30-minute pipeline review: how you win clients today, where enquiries drop off, and the
                  first fixes we&apos;d make. No pitch deck.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
                <Button href={BOOKING_URL} target="_blank" rel="noopener noreferrer" variant="primary">
                  Book a free pipeline review
                </Button>
                <Button href={PAGELENS_URL} target="_blank" rel="noopener" variant="outline-dark" icon={false}>
                  Or audit your site first
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ── Related projects ─────────────────────────────────────── */}
      {related.length > 0 && (
        <section className="pb-20 bg-white">
          <Container>
            <div className="mb-8 flex items-end justify-between gap-6">
              <h2
                className="font-bold text-text tracking-tight"
                style={{ fontSize: "clamp(24px, 3vw, 36px)", letterSpacing: "-0.02em" }}
              >
                More client work
              </h2>
              <Link
                href="/work"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4 whitespace-nowrap"
              >
                View all <MdArrowOutward />
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map((rel) => {
                const img = screens[rel.slug]?.desktop ?? rel.image;
                const lead = visibleResults(rel.results)[0];
                return (
                  <Link key={rel.slug} href={`/work/${rel.slug}`} className="group rounded-2xl overflow-hidden bg-surface block card-glow">
                    <div className="relative aspect-[4/3]" style={{ backgroundColor: rel.tint }}>
                      {img && (
                        <Image
                          src={img}
                          alt={rel.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className={`transition-transform duration-500 group-hover:scale-[1.03] ${
                            rel.imageStyle === "mockup" ? "object-contain p-6" : "object-cover object-top"
                          }`}
                        />
                      )}
                    </div>
                    <div className="p-6">
                      <p className="text-[13px] text-muted">{rel.sector}</p>
                      <h3 className="mt-1 text-lg font-bold text-text leading-tight">{rel.name}</h3>
                      {lead && <p className="mt-2 text-sm text-text/70">{rel.highlight}</p>}
                    </div>
                  </Link>
                );
              })}
            </div>
          </Container>
        </section>
      )}
    </main>
  );
}
