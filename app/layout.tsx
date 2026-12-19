import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import "./globals.css";
import CustomCursor from "./components/CustomCursor";
import { MotionProvider } from "./components/AnimatedText";
import { cn } from "@/lib/utils";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zaib | Product & UI/UX Designer",
  description:
    "Portfolio of Zaib, a product and UI/UX designer who designs in Figma and builds in React and Next.js. Case studies, UI screens and experiments.",
  icons: {
    icon: [{ url: "/zaib.png", type: "image/png" }],
    shortcut: "/zaib.png",
    apple: "/zaib.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", "scroll-smooth", "dark", inter.variable, instrumentSerif.variable, "font-sans")}
    >
      <body className="min-h-full flex flex-col bg-black text-[#ededed] relative font-sans selection:bg-neutral-800 selection:text-white">
        <CustomCursor />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
