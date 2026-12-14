import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MdArrowOutward } from "react-icons/md";
import Container from "@/app/components/Elements/Container";
import { BracketLink, SectionLabel, TwoTone } from "@/app/components/Elements/Editorial";
import AuditForm from "@/app/components/AuditForm";
import ProofStrip from "@/app/components/ProofStrip";
import ScrollFX from "@/app/components/ScrollFX";
import { getIndustry, industries } from "@/app/lib/industries";
import { projects } from "@/app/lib/projects";
import { BOOKING_URL, SITE_URL } from "@/app/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return {};
  const url = `${SITE_URL}/industries/${industry.slug}`;
  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: `${industry.metaTitle} | Lumixus Studio`, description: industry.metaDescription, url, type: "website" },
  };
}

// One page per industry, built for ads and search traffic: the buyer's pains
// in their words, how we bring them leads, real work in or near their
// industry, and the same two actions as the homepage.
export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const proof = industry.proofSlugs
    .map((s) => projects.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <main className="bg-ink text-fog">
      <ScrollFX />

      {/* Hero */}
      <header className="relative isolate overflow-hidden">
        <div className="hero-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
        <div
          className="hero-glow pointer-events-none absolute -top-40 left-1/2 -z-10 h-[560px] w-[1000px] -translate-x-1/2 rounded-full"
          aria-hidden="true"
        />
        <Container>
          <div className="max-w-3xl pt-36 sm:pt-44 pb-20 sm:pb-28">
            <p className="fx-up font-mono text-[12px] uppercase tracking-[0.24em] text-lilac">
              Lead generation for {industry.short.toLowerCase()}
            </p>
            <h1
              className="mt-6 font-medium tracking-[-0.04em] text-fog"
              style={{ fontSize: "clamp(38px, 5vw, 68px)", lineHeight: 1.03 }}
            >
              <span className="block [text-wrap:balance]">{industry.headline}</span>
              <span className="hero-shine block font-serif italic font-normal tracking-[-0.015em] text-[1.06em] [text-wrap:balance]">
                {industry.turn}
              </span>
            </h1>
            <p className="fx-up mt-6 max-w-[38rem] text-[17px] sm:text-[18px] leading-[1.6] text-white/60" style={{ ["--d" as string]: "0.1s" }}>
              {industry.intro}
            </p>

            <div className="fx-up mt-9 max-w-xl" style={{ ["--d" as string]: "0.2s" }}>
              <p className="mb-3 text-[15px] text-fog">
                Start free: <span className="text-white/55">find out where you&apos;re losing leads right now.</span>
              </p>
              <div className="hero-form relative rounded-[28px] p-2 sm:p-2.5">
                <AuditForm
                  id="industry-audit-url"
                  buttonLabel="Find my lost leads"
                  placement={`industry-${industry.slug}`}
                  variant="hero"
                />
              </div>
              <ProofStrip className="mt-5" />
            </div>

            <div className="fx-up mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-white/45" style={{ ["--d" as string]: "0.3s" }}>
              <span>Want more leads now?</span>
              <BracketLink href={BOOKING_URL} external>Book a free 30-minute pipeline review</BracketLink>
            </div>
          </div>
        </Container>
      </header>

      {/* Pains */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionLabel index="01" label="Sound familiar?" caption="Where the leads, and the money, go." />
          <ul className="mt-12 sm:mt-16 grid sm:grid-cols-2 gap-px overflow-hidden rounded-2xl bg-white/10" data-stagger>
            {industry.pains.map((p) => (
              <li key={p.title} className="bg-ink p-7 sm:p-9" data-stagger-item>
                <h2 className="text-[22px] font-medium tracking-[-0.03em] text-fog">{p.title}</h2>
                <p className="mt-3 text-[16px] leading-relaxed text-white/55">{p.cost}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Approach */}
      <section className="py-20 sm:py-28 bg-fog text-ink">
        <Container>
          <SectionLabel tone="light" index="02" label="How we bring you leads" caption="The Lumixus Lead Engine." />
          <div className="mt-12 sm:mt-16 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-20">
            <TwoTone tone="light" lead="Built for how your buyers buy." turn="Measured in leads, not likes." />
            <ol className="grid sm:grid-cols-2 gap-5" data-stagger>
              {industry.approach.map((a, i) => (
                <li key={a.title} className="rounded-2xl bg-white p-6 ring-1 ring-ink/[0.08]" data-stagger-item>
                  <p className="font-mono text-[11px] text-ink/40">0{i + 1}</p>
                  <h3 className="mt-3 text-[19px] font-medium tracking-[-0.02em]">{a.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/60">{a.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Proof */}
      {proof.length > 0 && (
        <section className="py-20 sm:py-28">
          <Container>
            <SectionLabel index="03" label="Related work" caption="Real projects, labelled results." />
            <ul className="mt-12 sm:mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {proof.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/work/${p.slug}`}
                    className="group flex h-full flex-col rounded-2xl p-7 ring-1 ring-white/10 hover:ring-lilac/40 hover:bg-white/[0.03] transition"
                  >
                    <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
                      {p.sector}
                      {p.kind === "in-house" && " · Our own product"}
                    </p>
                    <h3 className="mt-4 text-[22px] font-medium tracking-[-0.03em] text-fog">{p.name}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-white/55">{p.tagline}</p>
                    <p className="mt-6 text-[15px] font-medium text-lilac">{p.highlight}</p>
                    <p className="mt-1 text-[12px] text-white/35">{p.highlightSource}</p>
                    <span className="mt-auto pt-6 inline-flex items-center gap-1.5 text-[13px] text-white/60 group-hover:text-white">
                      Read the case study <MdArrowOutward aria-hidden="true" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* Closing CTA */}
      <section className="pb-24 sm:pb-32">
        <Container>
          <div className="crop p-8 sm:p-14 text-center">
            <TwoTone lead="Ready for more leads?" turn="Let's fill your pipeline." className="mx-auto max-w-3xl" />
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold text-white hover:bg-accent transition-colors"
              >
                Book a free pipeline review <MdArrowOutward aria-hidden="true" />
              </a>
              <BracketLink href="#industry-audit-url">Or run a free lead audit first</BracketLink>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
