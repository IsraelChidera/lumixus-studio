import Container from "@/app/components/Elements/Container";
import { SectionLabel } from "@/app/components/Elements/Editorial";

// `result` is only set where the client gave a specific, measured outcome.
// Vague lines ("grew significantly") read as filler to a careful buyer, so
// they're left out rather than shown.
type Quote = {
  quote: string;
  name: string;
  role: string;
  company: string;
  result?: string;
};

const testimonials: Quote[] = [
  {
    quote:
      "Lumixus went beyond building a website. They collaborated on SEO, social media, and ongoing performance analysis. They think like a partner, not a vendor.",
    name: "William Oharisi",
    role: "CEO",
    company: "Ayuda Content",
  },
  {
    quote:
      "They crafted a strategy that positions us as a real voice in our industry. Social engagement, recognition, and warmer conversations with prospects, all in the first quarter.",
    name: "Glory Ebere",
    role: "Founder",
    company: "Connectivia",
  },
  {
    quote:
      "They revamped our entire user experience, intuitive, engaging, and built to convert. Customer satisfaction rose and sales followed. They bridge design and business outcomes perfectly.",
    name: "James Oladele",
    role: "Co-Founder",
    company: "Nexo Tech",
  },
  {
    quote:
      "Partnering with Lumixus Studio was one of the best decisions we made. Fast, user-friendly, and now a real asset to our growth. Real business understanding, real results.",
    name: "Mr. Nebolisa",
    role: "Managing Director",
    company: "NAJEC FMCG",
    result: "Retail partner onboarding time down 40% (client-reported)",
  },
];

const initials = (name: string) =>
  name
    .replace(/^(Mr|Mrs|Ms|Dr)\.?\s+/i, "")
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");

const Testimonial = () => {
  const [featured, ...rest] = testimonials;

  return (
    <section id="testimonials" className="cv-auto py-24 sm:py-36 bg-ink">
      <Container>
        <SectionLabel index="07" label="Clients" caption="In their words." />

        {/* The featured quote in full, set in the serif voice */}
        <figure className="mt-14 sm:mt-20 max-w-5xl">
          <blockquote
            className="font-serif text-fog tracking-[-0.015em]"
            style={{ fontSize: "clamp(28px, 3.6vw, 54px)", lineHeight: 1.1 }}
            data-reveal
          >
            <span className="text-lilac">&ldquo;</span>
            Lumixus went beyond building a website. They collaborated on SEO, social media, and ongoing performance
            analysis. <span className="italic text-white/55">They think like a partner, not a vendor.</span>
            <span className="text-lilac">&rdquo;</span>
          </blockquote>
          <figcaption className="mt-10 flex items-center gap-3" data-reveal>
            <span
              className="w-11 h-11 rounded-full bg-primary/20 ring-1 ring-lilac/30 flex items-center justify-center text-[13px] font-bold text-fog"
              aria-hidden="true"
            >
              {initials(featured.name)}
            </span>
            <span>
              <span className="block text-[15px] font-semibold text-fog">{featured.name}</span>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-white/40">
                {featured.role}, {featured.company}
              </span>
            </span>
          </figcaption>
        </figure>

        <ul className="mt-20 sm:mt-28 border-t border-white/10" data-stagger>
          {rest.map((t) => (
            <li
              key={t.name}
              data-stagger-item
              className="grid md:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] gap-6 md:gap-16 py-9 border-b border-white/10"
            >
              <blockquote className="text-[17px] sm:text-[19px] text-white/75 leading-relaxed">&ldquo;{t.quote}&rdquo;</blockquote>
              <div className="md:text-right">
                <p className="text-[15px] font-semibold text-fog">{t.name}</p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/40 mt-1">
                  {t.role}, {t.company}
                </p>
                {t.result && <p className="mt-4 text-[13px] text-lilac">{t.result}</p>}
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

export default Testimonial;
