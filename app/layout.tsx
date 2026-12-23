import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { clinicConfig } from "@/data/clinic";
import "./globals.css";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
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
  themeColor: "#FFFFFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" className={ibmPlexArabic.variable}>
      <body className="min-h-screen overflow-x-clip bg-white text-[#0F172A] antialiased selection:bg-[#15803D]/15 selection:text-[#15803D]">
        {children}
      </body>
    </html>
  );
}
