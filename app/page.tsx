import type { Metadata } from "next";
import Hero from "./components/Hero";
import StartProject from "./components/StartProject";
import Problems from "./components/PainPoints";
import Services from "./components/Services";
import Works from "./components/Works";
import Process from "./components/Process";
import WhyLumixus from "./components/Pricing";
import Testimonial from "./components/Testimonial";
import Faq from "./components/Faq";
import Contact from "./components/BookACall";
import LeadMagnet from "./components/LeadMagnet";
import ScrollFX from "./components/ScrollFX";
import Results from "./components/Results";
import Founder from "./components/Founder";
import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION } from "./lib/site";

export const metadata: Metadata = {
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: SITE_URL
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    type: "website"
  }
};

export default function Home() {
  return (
    <main className="bg-ink text-fog">
      {/* Scroll choreography for the data-reveal / data-draw / data-parallax hooks below */}
      <ScrollFX />

      {/* Hero: typed eyebrow, two-tone headline, lead magnet first */}
      <Hero />

      {/* Social proof: marquee of client names */}
      <StartProject />

      {/* 01 The problem buyers recognise */}
      <Problems />

      {/* 02 The three productized offers */}
      <Services />

      {/* 03 Selected work: the flagship case studies */}
      <Works />

      {/* Client-reported numbers, full bleed: the page's change of pace */}
      <Results />

      {/* 04 How we work: the cycle with steps in the corners */}
      <Process />

      {/* The person behind the system */}
      <Founder />

      {/* 05 Free tool: the PageLens audit */}
      <LeadMagnet />

      {/* 06 Why Lumixus: comparison */}
      <WhyLumixus />

      {/* 07 Clients in their words */}
      <Testimonial />

      {/* 08 FAQ */}
      <Faq />

      {/* 09 Contact: form and booking */}
      <Contact />
    </main>
  );
}
