import { CERTIFICATIONS, REVIEWS } from "@/app/lib/proof";

// Review ratings and certifications, shown under the hero's audit form.
// Renders nothing until app/lib/proof.ts holds real entries.
const ProofStrip = ({ className = "" }: { className?: string }) => {
  if (REVIEWS.length === 0 && CERTIFICATIONS.length === 0) return null;

  return (
    <ul className={`flex flex-wrap items-center gap-2 ${className}`} aria-label="Reviews and certifications">
      {REVIEWS.map((r) => (
        <li key={r.platform}>
          <a
            href={r.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[13px] text-white/70 hover:border-lilac/40 hover:text-white transition-colors"
          >
            <span className="text-amber-300" aria-hidden="true">
              ★
            </span>
            <span className="font-semibold text-fog">{r.rating.toFixed(1)}</span>
            on {r.platform}
            <span className="text-white/40">· {r.count} reviews</span>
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
              className="inline-flex rounded-full border border-white/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white/55 hover:text-white transition-colors"
            >
              {c.name}
            </a>
          ) : (
            <span className="inline-flex rounded-full border border-white/10 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-white/55">
              {c.name}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
};

export default ProofStrip;
