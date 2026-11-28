import Image from "next/image";
import { MdArrowOutward } from "react-icons/md";
import type { Snapshot } from "@/app/lib/projects";

// Before and after, side by side. A side without an image shows the lines
// recorded from that version of the site (and where to check them) instead,
// so there's never an empty box. Drop an `image` into projects.ts to replace it.

const Placeholder = ({ snapshot, tone }: { snapshot: Snapshot; tone: "before" | "after" }) => (
  <div
    className={`absolute inset-0 flex flex-col justify-center gap-3 p-[7%] ${
      tone === "before" ? "bg-[#efeff3]" : "bg-primary/[0.06]"
    }`}
  >
    {snapshot.excerpt && snapshot.excerpt.length > 0 ? (
      <>
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
          On the page
        </p>
        <ul className="space-y-2">
          {snapshot.excerpt.map((line, i) => (
            <li
              key={line}
              className={`font-mono leading-snug break-words ${
                i === 0 ? "text-text text-[clamp(14px,1.5vw,19px)] font-semibold" : "text-text/60 text-[clamp(11px,1.1vw,13px)]"
              }`}
            >
              {line}
            </li>
          ))}
        </ul>
      </>
    ) : (
      <p className="text-[13px] text-muted max-w-[28ch]">
        {snapshot.placeholder ?? `Screenshot of the ${tone === "before" ? "original" : "new"} site to be added.`}
      </p>
    )}
  </div>
);

const Side = ({
  snapshot,
  tone,
  name,
  priority,
}: {
  snapshot: Snapshot;
  tone: "before" | "after";
  name: string;
  priority?: boolean;
}) => (
  <figure className="flex flex-col">
    <div className="flex items-center gap-2 mb-3">
      <span
        className={`inline-flex rounded-full px-3 py-1 text-[12px] font-semibold ${
          tone === "before" ? "bg-[#efeff3] text-text/70" : "bg-primary text-white"
        }`}
      >
        {tone === "before" ? "Before" : "After"}
      </span>
    </div>
    <div
      className={`relative aspect-[16/10] rounded-2xl overflow-hidden ring-1 ${
        tone === "before" ? "ring-border" : "ring-primary/20"
      }`}
    >
      {snapshot.image ? (
        <Image
          src={snapshot.image}
          alt={`${name} website, ${tone === "before" ? "before" : "after"} the project`}
          fill
          priority={priority}
          sizes="(max-width: 768px) 92vw, 600px"
          className={`${
            snapshot.fit === "contain" ? "object-contain bg-white p-[4%]" : "object-cover object-top"
          } ${tone === "before" ? "grayscale-[35%]" : ""}`}
        />
      ) : (
        <Placeholder snapshot={snapshot} tone={tone} />
      )}
    </div>
    <figcaption className="mt-4 text-[15px] leading-relaxed text-text/75">{snapshot.caption}</figcaption>
    {snapshot.sourceUrl && (
      <a
        href={snapshot.sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2 inline-flex items-center gap-1 text-[13px] font-medium text-muted hover:text-primary transition-colors w-fit"
      >
        {snapshot.sourceLabel ?? "Source"}
        <MdArrowOutward aria-hidden="true" />
      </a>
    )}
  </figure>
);

const BeforeAfter = ({
  before,
  after,
  name,
  priority = false,
}: {
  before: Snapshot;
  after: Snapshot;
  name: string;
  priority?: boolean;
}) => (
  <div className="grid md:grid-cols-2 gap-8 md:gap-6">
    <Side snapshot={before} tone="before" name={name} priority={priority} />
    <Side snapshot={after} tone="after" name={name} priority={priority} />
  </div>
);

export default BeforeAfter;
