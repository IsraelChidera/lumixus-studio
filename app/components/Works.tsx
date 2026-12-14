import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/app/components/Elements/Container";
import { BracketLink, SectionLabel, TwoTone } from "@/app/components/Elements/Editorial";
import { projects, visibleResults, type Project } from "@/app/lib/projects";
import { screens } from "@/app/lib/screens";

const hostOf = (url?: string) => {
  if (!url) return "";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
};

// WeRunAm has no screenshot in /public yet, so it gets a cover drawn in its
// own brand colours. Add `image` to its entry in projects.ts to replace this.
const WeRunAmCover = () => (
  <div className="absolute inset-0 bg-[#1c120b] flex flex-col justify-center px-[9%] overflow-hidden">
    <div
      className="absolute -right-[18%] -top-[30%] w-[70%] aspect-square rounded-full bg-[#e66a10]/35 blur-3xl"
      aria-hidden="true"
    />
    <p className="relative text-[#e66a10] font-bold tracking-tight text-[clamp(13px,1.3vw,16px)]">
      WeRunAm
    </p>
    <p
      className="relative mt-3 text-white font-bold leading-[1.02] tracking-[-0.03em]"
      style={{ fontSize: "clamp(26px, 3.4vw, 50px)" }}
    >
      You need it done.
      <br />
      We run am.
    </p>
    <div className="relative mt-6 flex flex-wrap gap-2">
      {["Market Run", "Errand Run", "Airport Rescue", "Import & Export"].map((s) => (
        <span
          key={s}
          className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-white/75 text-[clamp(10px,0.9vw,12px)] font-medium"
        >
          {s}
        </span>
      ))}
    </div>
  </div>
);

/** Browser chrome around a desktop capture. */
const BrowserFrame = ({ host, children }: { host: string; children: ReactNode }) => (
  <div className="rounded-[10px] overflow-hidden bg-white ring-1 ring-black/[0.06] shadow-[0_40px_90px_-35px_rgba(15,14,26,0.55)]">
    <div className="flex items-center gap-3 px-3.5 h-7 sm:h-8 border-b border-black/[0.06] bg-[#fbfbfd]">
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="w-2 h-2 rounded-full bg-[#ff5f57]/80" />
        <span className="w-2 h-2 rounded-full bg-[#febc2e]/80" />
        <span className="w-2 h-2 rounded-full bg-[#28c840]/80" />
      </span>
      {host && (
        <span className="mx-auto text-[10px] sm:text-[11px] text-muted bg-black/[0.04] rounded-md px-3 py-0.5 truncate max-w-[55%]">
          {host}
        </span>
      )}
      <span className="w-[42px]" aria-hidden="true" />
    </div>
    <div className="relative aspect-[16/10] bg-surface">{children}</div>
  </div>
);

/**
 * A project's live site on its brand tint: desktop in a browser window, with
 * the phone view overlapping when a mobile capture exists.
 */
export const Showcase = ({ project, priority = false }: { project: Project; priority?: boolean }) => {
  const host = hostOf(project.link);
  const shot = screens[project.slug];
  const desktop = shot?.desktop ?? (project.imageStyle === "mockup" ? undefined : project.image);
  const mobile = shot?.mobile;

  // Older assets that are already device mockups: show them as they are.
  if (!desktop && project.image && project.imageStyle === "mockup") {
    return (
      <div className="absolute inset-0 p-[7%]">
        <div className="relative w-full h-full">
          <Image
            src={project.image}
            alt={`${project.name} website on desktop and mobile`}
            fill
            priority={priority}
            sizes="(max-width: 1024px) 90vw, 680px"
            className="object-contain drop-shadow-[0_30px_40px_rgba(15,14,26,0.25)]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-0">
      <div
        className={`absolute ${
          mobile ? "top-[9%] left-[6%] w-[80%]" : "top-1/2 -translate-y-1/2 left-[8%] w-[84%]"
        }`}
      >
        <BrowserFrame host={host}>
          {desktop ? (
            <Image
              src={desktop}
              alt={`${project.name} website on desktop`}
              fill
              priority={priority}
              quality={90}
              sizes="(max-width: 1024px) 85vw, 620px"
              className="object-cover object-top"
            />
          ) : project.slug === "werunam" ? (
            <WeRunAmCover />
          ) : null}
        </BrowserFrame>
      </div>

      {mobile && (
        <div className="absolute right-[5%] bottom-[7%] w-[21%]">
          <div className="relative aspect-[390/844] rounded-[18%/8.5%] bg-[#0f0e1a] p-[4%] shadow-[0_30px_60px_-20px_rgba(15,14,26,0.6)]">
            <div className="relative w-full h-full rounded-[15%/7%] overflow-hidden bg-white">
              <Image
                src={mobile}
                alt={`${project.name} website on mobile`}
                fill
                quality={90}
                sizes="(max-width: 1024px) 22vw, 150px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// The four strongest projects: the three flagships, then the next in line.
const featured = [...projects.filter((p) => p.flagship), ...projects.filter((p) => !p.flagship)].slice(0, 4);

const Works = () => (
  <section id="works" className="cv-auto py-24 sm:py-36 bg-ink">
    <Container>
      <SectionLabel index="03" label="Selected work" caption="Before. After. Evidence." />

      <div className="mt-14 sm:mt-20 grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-8 lg:gap-20 items-end mb-14 sm:mb-20">
        <TwoTone lead="Work that brings in business." turn="Measured in leads and sales." />
        <p className="text-white/55 text-[17px] leading-relaxed max-w-md" data-reveal>
          Each project started with a business problem and ends with something you can check: a live site, an
          archived before, or a result the client shared from their own data.
        </p>
      </div>

      <ul className="grid md:grid-cols-2 gap-x-6 gap-y-14 sm:gap-y-20" data-stagger>
        {featured.map((project, i) => {
          const lead = visibleResults(project.results)[0];
          return (
            <li key={project.slug} data-stagger-item>
              <Link href={`/work/${project.slug}`} className="group block focus:outline-none" data-cursor="View case">
                <div
                  className="relative aspect-[4/3] rounded-[20px] overflow-hidden ring-1 ring-white/10 group-focus-visible:ring-2 group-focus-visible:ring-lilac"
                  style={{ backgroundColor: project.tint }}
                >
                  {/* Oversized inner layer so the parallax drift never shows an edge */}
                  <div className="absolute inset-[-6%]" data-parallax="0.08">
                    <div className="absolute inset-[6%] transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                      <Showcase project={project} priority={i < 2} />
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-start justify-between gap-6">
                  <div className="min-w-0">
                    <h3 className="text-[24px] sm:text-[28px] font-medium text-fog tracking-[-0.03em] leading-tight">
                      {project.name}
                    </h3>
                    <p className="mt-2 text-[16px] text-white/50 leading-relaxed max-w-md">{project.tagline}</p>
                  </div>
                  <p className="flex-shrink-0 pt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-white/40 text-right">
                    {project.kind === "in-house" ? "Our product" : project.sector}
                    <span className="ml-1.5 inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">
                      ↗
                    </span>
                  </p>
                </div>

                {lead && (
                  <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[15px]">
                    <span className="font-semibold text-fog">{project.highlight}</span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-lilac/80">{project.highlightSource}</span>
                  </p>
                )}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="mt-16 sm:mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <p className="text-white/45 text-sm max-w-md">
          Results marked client-reported were shared with us by the client from their own data.
        </p>
        <BracketLink href="/work">See every project, before and after</BracketLink>
      </div>
    </Container>
  </section>
);

export default Works;
