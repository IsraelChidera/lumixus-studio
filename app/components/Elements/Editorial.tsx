import Link from "next/link";
import type { ReactNode } from "react";

// The editorial building blocks shared by the homepage sections: a numbered
// mono label over a hairline, a two-tone headline whose lines slide up from
// a mask (see ScrollFX), and bracketed text actions.
//
// Every block takes a `tone`: "dark" (the default ink canvas) or "light" for
// the fog sections that break up the page's rhythm.

export type Tone = "dark" | "light";

/** "01 — SELECTED WORK" on the left, a one-line caption on the right. */
export const SectionLabel = ({
  index,
  label,
  caption,
  tone = "dark",
}: {
  index: string;
  label: string;
  caption?: string;
  tone?: Tone;
}) => {
  const light = tone === "light";
  return (
    <div
      className={`flex items-baseline justify-between gap-6 border-t pt-6 ${light ? "border-ink/15" : "border-white/10"}`}
      data-reveal
    >
      <p className={`font-mono text-[12px] uppercase tracking-[0.28em] ${light ? "text-ink/50" : "text-white/45"}`}>
        {index} <span className={`mx-1.5 ${light ? "text-ink/25" : "text-white/25"}`}>—</span> {label}
      </p>
      {caption && (
        <p className={`hidden sm:block text-[15px] text-right ${light ? "text-ink/55" : "text-white/55"}`}>{caption}</p>
      )}
    </div>
  );
};

/**
 * Headline in two voices: the statement in bold sans, the turn in a serif
 * italic. Each part is its own masked line so ScrollFX can slide them up in
 * turn. The serif carries the personality; the sans carries the claim.
 */
export const TwoTone = ({
  lead,
  turn,
  as: Tag = "h2",
  className = "",
  size = "clamp(30px, 3.8vw, 52px)",
  tone = "dark",
}: {
  lead: ReactNode;
  turn?: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
  size?: string;
  tone?: Tone;
}) => {
  const light = tone === "light";
  return (
    <Tag
      data-reveal="lines"
      className={`font-medium tracking-[-0.035em] ${className}`}
      style={{ fontSize: size, lineHeight: 1.06 }}
    >
      <span className="block overflow-hidden pb-[0.06em]">
        <span data-line className={`block ${light ? "text-ink" : "text-fog"}`}>
          {lead}
        </span>
      </span>
      {turn && (
        <span className="block overflow-hidden pb-[0.1em]">
          {/* Instrument Serif runs small beside bold Graphik, so it's set a touch larger */}
          <span
            data-line
            className={`block font-serif italic font-normal tracking-[-0.02em] text-[1.08em] leading-[1] [text-wrap:balance] ${
              light ? "text-ink/50" : "text-white/50"
            }`}
          >
            {turn}
          </span>
        </span>
      )}
    </Tag>
  );
};

/** "[ Let's talk → ]" */
export const BracketLink = ({
  href,
  children,
  className = "",
  external = false,
  tone = "dark",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
  tone?: Tone;
}) => {
  const light = tone === "light";
  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`group inline-flex items-center gap-1.5 font-mono text-[13px] transition-colors ${
        light ? "text-ink hover:text-primary" : "text-fog hover:text-white"
      } ${className}`}
    >
      <span className={`transition-colors ${light ? "text-ink/35 group-hover:text-primary" : "text-white/40 group-hover:text-lilac"}`}>
        [
      </span>
      <span className="px-1">{children}</span>
      <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">
        →
      </span>
      <span className={`transition-colors ${light ? "text-ink/35 group-hover:text-primary" : "text-white/40 group-hover:text-lilac"}`}>
        ]
      </span>
    </Link>
  );
};
