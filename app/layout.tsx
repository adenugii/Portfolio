import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  Outfit,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";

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
  title: "Ade Nugroho — Front-End Engineer",
  description:
    "Monochrome interactive portfolio of Ade Nugroho — Front-End Engineer specializing in kinetic web experiences, GSAP ScrollTrigger, WebGL, and Server-Driven UI.",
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
      </body>
    </html>
  );
}
