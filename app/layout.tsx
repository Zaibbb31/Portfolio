import type { Metadata, Viewport } from "next";
import { Anek_Latin, Doto, Martel, Martian_Mono } from "next/font/google";
import localFont from "next/font/local";
import { SITE } from "@/data/site";
import "./globals.css";

const anek = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anek" });
// Anek Devanagari and Noto Nastaliq Urdu (both OFL), cut down to the characters and the one weight painted on the station.
// New Hindi or Urdu copy needs these two files subset again.
const anekDevanagari = localFont({
  src: "./fonts/anek-devanagari-board.woff2",
  weight: "800",
  variable: "--font-anek-deva",
  adjustFontFallback: false,
});
const nastaliq = localFont({
  src: "./fonts/nastaliq-board.woff2",
  weight: "400 700",
  variable: "--font-nastaliq",
  adjustFontFallback: false,
});
const martel = Martel({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-martel" });
const mono = Martian_Mono({ subsets: ["latin"], axes: ["wdth"], variable: "--font-martian", preload: false });
const dots = Doto({ subsets: ["latin"], weight: "900", variable: "--font-dots", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: SITE.title,
  description: SITE.description,
  openGraph: { title: SITE.title, description: SITE.description, type: "website", siteName: "Zaib's Portfolio" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#1f2b27" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${anek.variable} ${anekDevanagari.variable} ${nastaliq.variable} ${martel.variable} ${mono.variable} ${dots.variable}`}
    >
      <body>
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
