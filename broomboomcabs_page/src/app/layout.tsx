
// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { GoogleTagManager, GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import { FloatingContactButtons } from "@/components/FloatingContactButtons";

/* ------------------------------------------------------------------ */
/* SEO METADATA                                                       */
/* ------------------------------------------------------------------ */

export const metadata: Metadata = {
  metadataBase: new URL("https://www.broomboomcabs.com"),

  title: "BroomBoom Cabs - All India Car Rental App Nearby",

  description:
    "BroomBoom Cabs - All India Outstation Cab Booking App & Car Rental Services Nearby. Book Cab in Advance for City Ride, Outstation, Rental, Airport & Station.",

  keywords:
    "outstation cab, car rental, book a cab in advance, cab booking app, all india cab, best outstation cab, best car rental service, cab near me",

  applicationName: "BroomBoom Cabs",

  authors: [
    { name: "BroomBoom Transportation Services Private Limited" },
  ],

  creator: "BroomBoom Transportation Services Private Limited",

  publisher: "BroomBoom Transportation Services Private Limited",

  category: "Travel",

  alternates: {
    canonical: "https://www.broomboomcabs.com",
  },

  /* CUSTOM META TAGS */
  other: {
    brand: "BroomBoom Cabs",
    copyright: "2026 BroomBoom Transportation Services Private Limited",
    "facebook-domain-verification": "cn9ly9midci1qm2kb9tokwvglffd7g",
  },

  /* FAVICON */
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" },
      { url: "/broomboom-icon.png", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.png",
  },

  /* SEARCH ENGINE ROBOTS */
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  /* OPEN GRAPH / FACEBOOK / SOCIAL SHARING */
  openGraph: {
    type: "website",
    url: "https://www.broomboomcabs.com/",
    title: "BroomBoom Cabs - All India Car Rental App Nearby",

    description:
      "BroomBoom Cabs - All India Outstation Cab Booking App & Car Rental Services Nearby. Book Cab in Advance for City Ride, Outstation, Rental, Airport & Station.",

    siteName: "BroomBoom Cabs",

    images: [
      {
        url: "https://www.broomboomcabs.com/logo.png",
        width: 1200,
        height: 630,
        alt: "BroomBoom Cabs - All India Car Rental",
      },
    ],
  },

  /* TWITTER / X */
  twitter: {
    card: "summary_large_image",

    title: "BroomBoom Cabs - All India Car Rental App Nearby",

    description:
      "BroomBoom Cabs - All India Outstation Cab Booking App & Car Rental Services Nearby. Book Cab in Advance for City Ride, Outstation, Rental, Airport & Station.",

    images: ["https://www.broomboomcabs.com/logo.png"],
  },
};

/* ------------------------------------------------------------------ */
/* VIEWPORT                                                           */
/* ------------------------------------------------------------------ */

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#051329",
};

/* ------------------------------------------------------------------ */
/* CONTACT DETAILS                                                    */
/* ------------------------------------------------------------------ */

const PHONE_NUMBER = "+918100451970";
const WHATSAPP_NUMBER = "918100451970";

const WHATSAPP_MESSAGE =
  "Hi BroomBoom Cabs, I want to book a cab.";

/* ------------------------------------------------------------------ */
/* GOOGLE TRACKING                                                    */
/* ------------------------------------------------------------------ */

const GTM_ID = "GTM-N6D7HH8";
const GA_ID = "G-JD89KXBSS2";

/* ------------------------------------------------------------------ */
/* ROOT LAYOUT                                                        */
/* ------------------------------------------------------------------ */

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col antialiased text-slate-800 bg-slate-50 selection:bg-amber-400 selection:text-slate-950">

        {/* WEBSITE CONTENT */}
        {children}

        {/* FLOATING CALL + WHATSAPP BUTTONS */}
        <FloatingContactButtons />

      </body>

      {/* GOOGLE TAG MANAGER */}
      <GoogleTagManager gtmId={GTM_ID} />

      {/* GOOGLE ANALYTICS 4 */}
      <GoogleAnalytics gaId={GA_ID} />
    </html>
  );
}
