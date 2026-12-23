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

export const metadata: Metadata = {
  title: `${clinicConfig.fullName} | ${clinicConfig.description}`,
  description: `${clinicConfig.nameAr} — ${clinicConfig.hours} — ${clinicConfig.address}. التخصصات: ${clinicConfig.specialties.map((s) => s.name).join("، ")}.`,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FAFAF7",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={ibmPlexArabic.variable}>
      <body className="min-h-screen overflow-x-clip bg-[#FAFAF7] text-[17px] text-[#14201C] antialiased selection:bg-[#006838]/15 selection:text-[#006838]">
        {children}
      </body>
    </html>
  );
}
