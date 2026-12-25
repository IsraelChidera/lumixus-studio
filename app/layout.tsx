import type { Metadata } from "next";
import "./globals.css";
import Script from "next/script";
import localFont from "next/font/local";
import { Instrument_Serif, JetBrains_Mono } from "next/font/google";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { SITE_URL, SITE_TITLE, SITE_DESCRIPTION, BUSINESS } from "./lib/site";
import { faqs } from "./lib/faqs";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: "%s | Lumixus Studio"
  },
  description: SITE_DESCRIPTION,
  applicationName: "Lumixus Studio",
  keywords: [
    "digital growth systems",
    "B2B lead generation agency",
    "B2B service business marketing",
    "B2B client acquisition",
    "B2B website design",
    "lead generation for service businesses",
    "B2B marketing agency",
    "conversion rate optimization",
    "marketing automation",
    "Lumixus Studio",
    "Lumixus"
  ],
  authors: [{ name: "Lumixus Studio", url: SITE_URL }],
  creator: "Lumixus Studio",
  publisher: "Lumixus Studio",
  category: "B2B Marketing Agency",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: "Lumixus Studio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Lumixus Studio - Get seen. Get leads. Get paid. Marketing for B2B service businesses"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    site: "@lumixus_studio",
    creator: "@lumixus_studio",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [`${SITE_URL}/og-image.png`]
  },
  verification: {
    google: "88ZqRCGFRf_I2IGEUIxUaF0Wes8tGZq59uGbTjImxAo"
  },
  alternates: {
    canonical: SITE_URL
  }
};

const myFont = localFont({
  src: [
    {
      path: "./fonts/GraphikExtralight.otf",
      weight: "200",
      style: "normal"
    },
    {
      path: "./fonts/GraphikLight.otf",
      weight: "300",
      style: "normal"
    },
    {
      path: "./fonts/GraphikRegular.otf",
      weight: "400",
      style: "normal"
    },
    {
      path: "./fonts/GraphikMedium.otf",
      weight: "500",
      style: "normal"
    },
    {
      path: "./fonts/GraphikBold.otf",
      weight: "600",
      style: "normal"
    },
    {
      path: "./fonts/GraphikBlack.otf",
      weight: "700",
      style: "normal"
    }
  ],
  variable: "--font-graphik"
});

// Labels, indexes and bracketed actions: the editorial "annotation" voice.
const monoFont = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap"
});

const serifFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap"
});

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  // ── Schema: Organization + ProfessionalService ─────────────────────────────
  // One entity for the business, built from BUSINESS in lib/site.ts so the
  // schema, the footer and the Google Business Profile all state the same
  // name, phone and location. Empty fields are left out, never guessed.
  const address = Object.fromEntries(
    Object.entries(BUSINESS.address).filter(([, value]) => Boolean(value))
  );
  const hasLocality = Boolean(BUSINESS.address.addressLocality);
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${SITE_URL}/#organization`,
    name: BUSINESS.name,
    alternateName: "Lumixus",
    ...(BUSINESS.legalName ? { legalName: BUSINESS.legalName } : {}),
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo-1.png`,
      width: 300,
      height: 60
    },
    image: `${SITE_URL}/og-image.png`,
    description: SITE_DESCRIPTION,
    slogan: "Get seen. Get leads. Get paid. Marketing for B2B service businesses",
    foundingDate: BUSINESS.foundingDate,
    founder: { "@type": "Person", name: BUSINESS.founder },
    email: BUSINESS.email,
    ...(BUSINESS.telephone ? { telephone: BUSINESS.telephone } : {}),
    ...(hasLocality && { address: { "@type": "PostalAddress", ...address } }),
    areaServed: BUSINESS.areaServed.map((name) =>
      name === "Worldwide" ? name : { "@type": "Country", name }
    ),
    ...(BUSINESS.openingHours.length > 0 && {
      openingHoursSpecification: BUSINESS.openingHours.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes
      }))
    }),
    ...(BUSINESS.googleBusinessProfileUrl ? { hasMap: BUSINESS.googleBusinessProfileUrl } : {}),
    knowsAbout: [
      "B2B lead generation",
      "Conversion rate optimisation",
      "Paid advertising management",
      "Ad campaign optimisation",
      "Landing page design",
      "Search engine optimisation",
      "Marketing automation",
      "Positioning and messaging"
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: BUSINESS.email,
      ...(BUSINESS.telephone ? { telephone: BUSINESS.telephone } : {}),
      contactType: "sales",
      areaServed: BUSINESS.areaServed,
      availableLanguage: "en"
    },
    makesOffer: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Growth Audit",
          serviceType: "Marketing and client acquisition audit",
          description: "A review of a business's offer, website, ads, content and lead follow-up, with a ranked plan to win more clients."
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Client Acquisition System",
          serviceType: "Client acquisition and lead generation system",
          description: "Positioning and offer, website or landing pages, ad campaigns and video creative, CRM, tracking and instant lead follow-up, built and connected."
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Growth Partner",
          serviceType: "Ongoing ads management, video and content, and growth marketing",
          description: "Monthly ads management and testing, video editing and content, SEO and page improvements, with a monthly report on new clients and cost per client."
        }
      }
    ],
    sameAs: [
      ...BUSINESS.sameAs,
      ...(BUSINESS.googleBusinessProfileUrl ? [BUSINESS.googleBusinessProfileUrl] : [])
    ]
  };

  // ── Schema: WebSite ───────────────────────────────────────────────────────
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Lumixus Studio",
    description: "Get seen. Get leads. Get paid. Marketing for B2B service businesses",
    publisher: {
      "@id": `${SITE_URL}/#organization`
    },
    inLanguage: "en"
  };

  // ── Schema: FAQPage ───────────────────────────────────────────────────────
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer }
    }))
  };

  return (
    <html
      lang="en"
      className={`${myFont.variable} ${myFont.className} ${serifFont.variable} ${monoFont.variable}`}
    >
      <head></head>

      <script async src="https://www.googletagmanager.com/gtag/js?id=G-MJN0GECS0H"></script>

      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-MJN0GECS0H');
        `}
      </Script>

      <body className="relative">
        <Navbar />
        {children}
        <Footer />
        <CustomCursor />

        {/* Live chat loads after everything else, so it never delays the page */}
        <Script src="https://code.tidio.co/eags5ma6uvurxlw7que0lrhkgybpmcfl.js" strategy="lazyOnload" />

        {/* Structured Data - Organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema)
          }}
        />

        {/* Structured Data - WebSite */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />

        {/* Structured Data - FAQPage */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </body>
    </html>
  );
}
