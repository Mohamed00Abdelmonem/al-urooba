import type { Metadata } from "next";
import {
  Plus_Jakarta_Sans,
  Alexandria,
  IBM_Plex_Sans_Arabic,
} from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const alexandria = Alexandria({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-alexandria",
  display: "swap",
});

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Al-Urooba International | Electrical Engineering & Industrial Power Solutions",
  description:
    "Al-Urooba International — Medium & low-voltage substations, power transformer engineering, switchgear manufacturing, certified electrical testing, and technical asset management.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${plusJakarta.variable} ${alexandria.variable} ${ibmPlexArabic.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#F7FAFD] text-[#133B63] selection:bg-[#E5A91A] selection:text-[#133B63]">
        {children}
      </body>
    </html>
  );
}
