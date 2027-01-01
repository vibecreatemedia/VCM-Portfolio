import type { Metadata, Viewport } from "next";
import { Geist, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CustomCursor } from "@/components/CustomCursor";

const geist = Geist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-geist",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: "VibeCreate Media — Digital Creative Agency",
    template: "%s | VibeCreate Media",
  },
  description:
    "We help ambitious businesses grow through powerful digital experiences, strategic marketing, branding, websites, and intelligent automation.",
  keywords: [
    "VibeCreate Media",
    "creative agency",
    "digital marketing",
    "branding",
    "website design and development",
    "performance marketing",
    "WhatsApp automation",
    "custom software solutions",
  ],
  openGraph: {
    title: "VibeCreate Media — Building Brands. Creating Digital Impact.",
    description:
      "We help ambitious businesses grow through powerful digital experiences, strategic marketing and intelligent technology.",
    type: "website",
    locale: "en_US",
    siteName: "VibeCreate Media",
  },
  twitter: {
    card: "summary_large_image",
    title: "VibeCreate Media — Digital Creative Agency",
    description:
      "We help ambitious businesses grow through powerful digital experiences, strategic marketing and intelligent technology.",
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${geist.variable} ${cormorant.variable} dark`}
      suppressHydrationWarning
    >
      <body
        className="bg-void text-ivory antialiased selection:bg-gold/30 selection:text-ivory"
        suppressHydrationWarning
      >
        <div aria-hidden="true" className="grain-overlay" />
        <CustomCursor />
        <Navbar />
        <main className="min-h-screen w-full overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
