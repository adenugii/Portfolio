import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  Outfit,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { CommandPalette } from "@/components/incursion/CommandPalette";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
};

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://adenugroho.vercel.app"),
  title: "Ade Nugroho — Front-End Engineer",
  description:
    "Black & White INCURSION interactive portfolio of Ade Nugroho — Front-End Engineer specializing in WebGL2 motion, GSAP ScrollTrigger choreography, and enterprise Server-Driven UI.",
  openGraph: {
    title: "Ade Nugroho — Front-End Engineer",
    description:
      "Interactive WebGL2 motion, GSAP ScrollTrigger choreography, and enterprise Server-Driven UI portfolio.",
    url: "https://adenugroho.vercel.app",
    siteName: "Ade Nugroho — Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ade Nugroho — Front-End Engineer",
    description:
      "Interactive WebGL2 motion, GSAP ScrollTrigger choreography, and enterprise Server-Driven UI portfolio.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${plusJakarta.variable} ${instrumentSerif.variable}`}
    >
      <body className="bg-[#F6F6F6] text-[#090909] font-sans antialiased selection:bg-[#090909] selection:text-[#F6F6F6]">
        <SmoothScroll>{children}</SmoothScroll>
        <CommandPalette />
      </body>
    </html>
  );
}
