import { CERTIFICATIONS, REVIEWS } from "@/app/lib/proof";

// Review ratings and certifications, shown under the hero's audit form.
// Renders nothing until app/lib/proof.ts holds real entries.
const ProofStrip = ({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) => {
  const light = tone === "light";
  if (REVIEWS.length === 0 && CERTIFICATIONS.length === 0) return null;

  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`} aria-label="Reviews and certifications">
      {REVIEWS.map((r) => (
        <li key={r.platform}>
          <a
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] transition-colors ${
              light ? "border-ink/15 bg-white text-ink/75 hover:border-primary" : "border-white/10 bg-white/[0.04] text-white/70 hover:border-lilac/40 hover:text-white"
            }`}
          >
            <span className="text-amber-300" aria-hidden="true">
              ★
            </span>
            <span className={`font-semibold ${light ? "text-ink" : "text-fog"}`}>{r.rating.toFixed(1)}</span>
            on {r.platform}
            <span className={light ? "text-ink/55" : "text-white/40"}>· {r.count} reviews</span>
          </a>
        </li>
      ))}
      {CERTIFICATIONS.map((c) => (
        <li key={c.name}>
          {c.url ? (
            <a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider ${light ? "border-ink/15 text-ink/65" : "border-white/10 text-white/55 hover:text-white"}`}
            >
              {c.name}
            </a>
          ) : (
            <span className={`inline-flex rounded-full border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider ${light ? "border-ink/15 text-ink/65" : "border-white/10 text-white/55"}`}>
              {c.name}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
};

export default ProofStrip;
