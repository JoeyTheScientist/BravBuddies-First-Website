import type { Metadata } from "next";
import { Alice, Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const alice = Alice({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-alice",
  display: "swap",
});

const barlow = Barlow({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-barlow",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  weight: ["600", "700"],
  subsets: ["latin"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brāv Buddies | Mobilization Intelligence for Emergency Response",
  description:
    "Brāv Buddies is the AI-powered mobilization intelligence platform for emergency response commanders. Real-time TRACKED answers — no behavior change required.",
  keywords:
    "emergency response, mobilization intelligence, National Guard, military readiness, AI platform, deployment coordination",
  openGraph: {
    title: "Brāv Buddies | Mobilization Intelligence for Emergency Response",
    description:
      "The AI-powered mobilization intelligence platform for emergency response commanders.",
    siteName: "Brāv Buddies",
    type: "website",
    images: [
      {
        url: "/images/Color_logo_with_background.png",
        width: 1200,
        height: 630,
        alt: "Brāv Buddies — Critical Insights. Mission Readiness.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Brāv Buddies | Mobilization Intelligence",
    description:
      "The AI-powered mobilization intelligence platform for emergency response commanders.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${alice.variable} ${barlow.variable} ${barlowCondensed.variable}`}
    >
      <body className="font-barlow antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
