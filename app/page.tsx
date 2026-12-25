import type { Metadata } from "next";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Problem from "./components/PainPoints";
import AcquisitionSystem from "./components/AcquisitionSystem";
import Offers from "./components/Services";
import Works from "./components/Works";
import Results from "./components/Results";
import Founder from "./components/Founder";
import Testimonial from "./components/Testimonial";
import Faq from "./components/Faq";
import StartLanes from "./components/StartLanes";
import Contact from "./components/BookACall";
import ScrollFX from "./components/ScrollFX";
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

// The page argues one thing: winning clients takes every channel working as
// one path, and Lumixus runs the whole path. Light sections make the case,
// dark sections carry the proof and the ways to start.
export default function Home() {
  return (
    <main className="bg-ink text-fog">
      {/* Scroll choreography for the data-reveal / data-draw / data-parallax hooks below */}
      <ScrollFX />

      {/* Promise, free PageLens audit, and one client's journey across our channels */}
      <Hero />

      {/* Services and the numbers they move, as a market ticker */}
      <Ticker />

      {/* 01 Five vendors, nobody owns new clients */}
      <Problem />

      {/* 02 Strategy → attention → conversion → follow-up, every service in its place */}
      <AcquisitionSystem />

      {/* 03 Growth Audit, Client Acquisition System, Growth Partner */}
      <Offers />

      {/* 04 Selected work: the flagship case studies */}
      <Works />

      {/* Client-reported numbers, full bleed */}
      <Results />

      {/* The person behind the team */}
      <Founder />

      {/* 05 Clients in their words */}
      <Testimonial />

      {/* 06 FAQ */}
      <Faq />

      {/* 07 Three ways in: PageLens, the form, a call */}
      <StartLanes />

      {/* 08 Contact form and booking */}
      <Contact />
    </main>
  );
}
