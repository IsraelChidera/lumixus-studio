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
import { Showcase } from "@/app/components/Works";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  const description = `${project.tagline}.`;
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

/** Sticky heading on the left, content on the right. */
const Chapter = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="grid lg:grid-cols-[260px_minmax(0,1fr)] gap-6 lg:gap-16 py-14 sm:py-16 border-t border-border">
    <h2 className="lg:sticky lg:top-28 self-start font-bold text-text text-[26px] sm:text-[30px] tracking-[-0.03em] leading-tight">
      {title}
    </h2>
    <div className="min-w-0">{children}</div>
  </section>
);

const ResultCard = ({ result }: { result: Result }) => (
  <div className="rounded-2xl p-6 bg-white/[0.06] ring-1 ring-white/10">
    <p className="font-bold tracking-[-0.04em] leading-none text-white" style={{ fontSize: "clamp(30px, 3.4vw, 46px)" }}>
      {result.value}
    </p>
    <p className="mt-3 text-[15px] leading-snug text-white/70">{result.label}</p>
    <p className="mt-4 text-[12px] font-semibold text-[#a7a9ff]">
      {EVIDENCE_LABEL[result.source as keyof typeof EVIDENCE_LABEL]}
    </p>
  </div>
);

/** Only links out when the client's domain is up. */
const SiteLink = ({ project }: { project: Project }) =>
  project.link && project.liveStatus !== "offline" ? (
    <Button href={project.link} target="_blank" rel="noopener noreferrer" variant="outline-dark">
      Visit the live site
    </Button>
  ) : null;

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const related = getRelatedProjects(project.relatedSlugs);
  const results = visibleResults(project.results);
  const { comparison, quote } = project;
  const facts = project.stack.length > 0 ? [...project.facts, { label: "Tools", value: project.stack.join(", ") }] : project.facts;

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
            All work
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-6">
            <span className="text-xs font-semibold text-[#a7a9ff]">Case study · {project.sector}</span>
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

          {results.length > 0 && (
            <div className={`mt-14 grid gap-4 ${results.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
              {results.map((r) => (
                <ResultCard key={r.label} result={r} />
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* ── Summary + facts ──────────────────────────────────────── */}
      <section className="bg-white pt-16 sm:pt-20">
        <Container>
          <div className="grid lg:grid-cols-[minmax(0,1fr)_380px] gap-10 lg:gap-16">
            <p
              className="text-text font-medium leading-[1.45] tracking-[-0.015em]"
              style={{ fontSize: "clamp(20px, 2vw, 26px)" }}
            >
              {project.summary}
            </p>
            <dl className="rounded-2xl bg-surface ring-1 ring-border p-6 sm:p-7 grid gap-5 self-start">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-[13px] text-muted">{f.label}</dt>
                  <dd className="mt-1 text-[15px] font-medium text-text">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* ── The site: before and after, or the finished site alone ─ */}
      <section className="bg-white py-16 sm:py-20">
        <Container>
          {comparison ? (
            <div className="rounded-[28px] bg-surface p-5 sm:p-10">
              <BeforeAfter comparison={comparison} name={project.name} full priority />
            </div>
          ) : (
            <div
              className="relative aspect-[4/3] rounded-[28px] overflow-hidden"
              style={{ backgroundColor: project.tint }}
            >
              <Showcase project={project} priority large />
            </div>
          )}
        </Container>
      </section>

      <div className="bg-white pb-8">
        <Container>
          {comparison && (
            <Chapter title="What we changed">
              <ol className="space-y-12">
                {comparison.changes.map((c) => (
                  <li key={c.title}>
                    <h3 className="text-[21px] font-bold text-text tracking-[-0.02em]">{c.title}</h3>
                    <dl className="mt-4 grid sm:grid-cols-2 gap-4">
                      <div className="rounded-2xl bg-surface p-5">
                        <dt className="text-[13px] font-semibold text-muted">Before</dt>
                        <dd className="mt-1.5 text-[16px] text-text/75 leading-relaxed">{c.before}</dd>
                      </div>
                      <div className="rounded-2xl bg-primary/[0.05] ring-1 ring-primary/10 p-5">
                        <dt className="text-[13px] font-semibold text-primary">After</dt>
                        <dd className="mt-1.5 text-[16px] text-text/85 leading-relaxed">{c.after}</dd>
                      </div>
                    </dl>
                    <p className="mt-4 text-[17px] text-text/80 leading-[1.7]">
                      <span className="font-semibold text-text">Why it matters:</span> {c.value}
                    </p>
                  </li>
                ))}
              </ol>
            </Chapter>
          )}

          <Chapter title={comparison ? "What else we added" : "What we did, and why it helps"}>
            <div className="space-y-9">
              {project.value.map((v) => (
                <div key={v.title}>
                  <h3 className="text-[21px] font-bold text-text tracking-[-0.02em]">{v.title}</h3>
                  <p className="mt-2 text-[17px] text-text/75 leading-[1.7]">{v.body}</p>
                </div>
              ))}
            </div>
          </Chapter>
        </Container>
      </div>

      {/* ── Client quote ─────────────────────────────────────────── */}
      {quote && (
        <section className="bg-white pb-16">
          <Container>
            <figure className="rounded-[28px] bg-dark p-8 sm:p-14 relative overflow-hidden">
              <div className="absolute -right-24 -bottom-24 w-[420px] h-[420px] rounded-full bg-primary/25 blur-[100px] pointer-events-none" aria-hidden="true" />
              <blockquote
                className="relative text-white font-bold tracking-[-0.025em] max-w-4xl"
                style={{ fontSize: "clamp(22px, 2.6vw, 34px)", lineHeight: 1.25 }}
              >
                &ldquo;{quote.text}&rdquo;
              </blockquote>
              <figcaption className="relative mt-8 text-white/60 text-[15px]">
                <span className="text-white font-semibold">{quote.name}</span>, {quote.role}
              </figcaption>
            </figure>
          </Container>
        </section>
      )}

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 bg-white">
        <Container>
          <div className="rounded-[28px] bg-dark relative overflow-hidden p-10 sm:p-16 noise">
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[420px] h-[420px] bg-primary/20 rounded-full blur-[110px] pointer-events-none" />
            <div className="relative z-10 grid lg:grid-cols-[minmax(0,1fr)_auto] gap-8 items-end">
              <div>
                <h2
                  className="font-bold text-white tracking-tight max-w-2xl"
                  style={{ fontSize: "clamp(26px, 3.2vw, 42px)", letterSpacing: "-0.03em", lineHeight: 1.1 }}
                >
                  {project.ctaLine}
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
                More work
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
                            rel.imageStyle === "mockup" && !screens[rel.slug] ? "object-contain p-6" : "object-cover object-top"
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
