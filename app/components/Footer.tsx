import Image from "next/image";
import Container from "@/app/components/Elements/Container";
import logo from "@/public/logo-white.png";
import { FaInstagram, FaFacebook } from "react-icons/fa6";
import { MdMarkEmailRead } from "react-icons/md";
import CalEmbed from "@/app/components/CalEmbed";
import Link from "next/link";
import { BUSINESS, PAGELENS_URL } from "@/app/lib/site";
import { industries } from "@/app/lib/industries";

// Shown as text so visitors and Google see the same contact details as the
// Google Business Profile. Empty fields in BUSINESS are skipped.
const location = [BUSINESS.address.addressLocality, BUSINESS.address.addressRegion]
  .filter(Boolean)
  .join(", ");

const Footer = () => {
  return (
    <footer className="cv-auto bg-ink border-t border-white/10">
      {/* Cal.com embed */}
      <div className="border-b border-white/10 py-20 sm:py-24 bg-ink">
        <Container>
          <div className="grid lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] gap-10 lg:gap-16 items-start">
            <div>
              <h2
                className="font-bold text-fog"
                style={{ fontSize: "clamp(30px, 3.6vw, 48px)", letterSpacing: "-0.035em", lineHeight: 1.05 }}
              >
                Prefer to talk it through?
              </h2>
              <p className="mt-5 text-white/50 text-[16px] leading-relaxed max-w-sm">
                Pick a time for a 30-minute pipeline review. We&apos;ll look at where your
                leads come from today and the fastest way to get more.
              </p>
            </div>
            <CalEmbed />
          </div>
        </Container>
      </div>

      {/* Footer content */}
      <Container className="py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/">
              <Image src={logo} alt="Lumixus Studio" className="h-5 w-auto mb-5" />
            </Link>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              We build digital growth systems for B2B service businesses: positioning, website, content, SEO and follow-up that turn your digital presence into a consistent source of leads and customers.
            </p>
            <address className="not-italic mt-5 space-y-1 text-sm text-white/50">
              <p className="font-semibold text-fog">{BUSINESS.name}</p>
              {location && <p>{location}</p>}
              <p>
                <a href={`mailto:${BUSINESS.email}`} className="hover:text-lilac transition-colors">
                  {BUSINESS.email}
                </a>
              </p>
              {BUSINESS.telephone && (
                <p>
                  <a href={`tel:${BUSINESS.telephone.replace(/\s+/g, "")}`} className="hover:text-lilac transition-colors">
                    {BUSINESS.telephone}
                  </a>
                </p>
              )}
            </address>
            <div className="flex items-center gap-3 mt-6">
              <Link
                href="mailto:lumixusstudio@gmail.com"
                aria-label="Email Lumixus Studio"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-lilac hover:border-lilac transition-colors"
              >
                <MdMarkEmailRead className="w-4 h-4" />
              </Link>
              <Link
                href="https://www.instagram.com/lumixus.studio/"
                aria-label="Lumixus Studio on Instagram"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-lilac hover:border-lilac transition-colors"
              >
                <FaInstagram className="w-4 h-4" />
              </Link>
              <Link
                href="https://www.facebook.com/profile.php?id=61563258786419"
                aria-label="Lumixus Studio on Facebook"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-lilac hover:border-lilac transition-colors"
              >
                <FaFacebook className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-sm font-semibold text-fog mb-5">Navigation</p>
            <ul className="space-y-3">
              {[
                { label: "Home", href: "/" },
                { label: "What we do", href: "/#system" },
                { label: "Offers", href: "/#offers" },
                { label: "Client work", href: "/work" },
                { label: "Free lead audit", href: PAGELENS_URL },
                { label: "Journal", href: "/resources" }
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/50 hover:text-lilac transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="text-sm font-semibold text-fog mb-5">Services</p>
            <ul className="space-y-3">
              {[
                "Growth Audit",
                "Client Acquisition System",
                "Growth Partner",
                "Ads & video creative",
                "Websites & landing pages"
              ].map((s) => (
                <li key={s}>
                  <Link href="/#offers" className="text-sm text-white/50 hover:text-lilac transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-sm font-semibold text-fog mt-8 mb-5">Industries</p>
            <ul className="space-y-3">
              {industries.map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries/${i.slug}`} className="text-sm text-white/50 hover:text-lilac transition-colors">
                    {i.short}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/50">
            &copy; {new Date().getFullYear()} Lumixus Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/resources" className="text-xs text-white/50 hover:text-lilac transition-colors">
              Resources
            </Link>
            <Link href="mailto:lumixusstudio@gmail.com" className="text-xs text-white/50 hover:text-lilac transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
