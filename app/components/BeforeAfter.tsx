import Image from "next/image";
import type { Comparison, Shot } from "@/app/lib/projects";

// Real screenshots of the old and new site, side by side. `full` shows the
// whole capture; otherwise it is cropped to the top of the page.

const Side = ({
  shot,
  tone,
  name,
  full,
  priority,
}: {
  shot: Shot;
  tone: "before" | "after";
  name: string;
  full?: boolean;
  priority?: boolean;
}) => (
  <figure>
    <span
      className={`inline-flex rounded-full px-3 py-1 mb-3 text-[12px] font-semibold ${
        tone === "before" ? "bg-[#e4e4ea] text-text/70" : "bg-primary text-white"
      }`}
    >
      {tone === "before" ? "Before" : "After"}
    </span>
    <div
      className={`rounded-2xl overflow-hidden ring-1 ${tone === "before" ? "ring-border" : "ring-primary/20"} ${
        full ? "" : "aspect-[4/3]"
      }`}
    >
      <Image
        src={shot.image}
        alt={`${name} homepage ${tone === "before" ? "before" : "after"} the redesign`}
        width={shot.width}
        height={shot.height}
        priority={priority}
        sizes="(max-width: 768px) 92vw, 620px"
        className="w-full h-auto"
      />
    </div>
    <figcaption className="mt-4 text-[15px] leading-relaxed text-text/75">{shot.caption}</figcaption>
  </figure>
);

const BeforeAfter = ({
  comparison,
  name,
  full = false,
  priority = false,
}: {
  comparison: Comparison;
  name: string;
  full?: boolean;
  priority?: boolean;
}) => (
  <div className="grid md:grid-cols-2 gap-8 md:gap-6">
    <Side shot={comparison.before} tone="before" name={name} full={full} priority={priority} />
    <Side shot={comparison.after} tone="after" name={name} full={full} priority={priority} />
  </div>
);

export default BeforeAfter;
