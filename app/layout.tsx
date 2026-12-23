import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { clinicConfig } from "@/data/clinic";
import "./globals.css";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://arqaclinics.vercel.app");

const siteTitle = "عيادات أرقى التخصصية — طوارئ ٢٤ ساعة في البدرشين";
const siteDescription =
  "عيادات أرقى التخصصية (ARQA Clinics) — مفتوح ٢٤ ساعة طول الأسبوع في البدرشين، الجيزة. طريق مصر أسيوط السريع، بجوار البنك الأهلي المصري، أعلى صيدلية د. أحمد شكري. ١٤ تخصص طبي وطوارئ ومعمل وأشعة وتمريض وصيدلية ٢٤ ساعة.";

export const metadata: Metadata = {
  metadataBase: new URL(rawSiteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: clinicConfig.fullName,
    locale: "ar_EG",
    type: "website",
    images: [
      {
        url: "/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "عيادات أرقى التخصصية — طوارئ ٢٤ ساعة — البدرشين",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/opengraph-image.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAFAF7",
  viewportFit: "cover",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: clinicConfig.nameAr,
  alternateName: clinicConfig.nameEn,
  description: clinicConfig.description,
  url: rawSiteUrl,
  image: `${rawSiteUrl}/opengraph-image.png`,
  logo: `${rawSiteUrl}/logo.png`,
  telephone: "+201271914172",
  contactPoint: clinicConfig.phones.map((phone) => ({
    "@type": "ContactPoint",
    telephone: phone.tel.startsWith("0")
      ? `+20${phone.tel.slice(1)}`
      : phone.tel,
    contactType: "customer service",
    availableLanguage: ["Arabic"],
  })),
  address: {
    "@type": "PostalAddress",
    streetAddress: clinicConfig.address,
    addressLocality: "البدرشين",
    addressRegion: "الجيزة",
    addressCountry: "EG",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 29.8474058,
    longitude: 31.2833889,
  },
  hasMap: clinicConfig.GOOGLE_MAPS_URL,
  openingHours: "Mo-Su 00:00-23:59",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  medicalSpecialty: clinicConfig.specialties.map((s) => s.name),
  sameAs: [clinicConfig.facebookUrl, clinicConfig.instagramUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={ibmPlexArabic.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen overflow-x-clip bg-[#FAFAF7] text-[17px] text-[#14201C] antialiased selection:bg-[#006838]/15 selection:text-[#006838]">
        {children}
      </body>
    </html>
  );
}
