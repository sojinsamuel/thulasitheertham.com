import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { StructuredData } from "@/components/StructuredData";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://thulasitheerthamayurveda.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Thulasi Theertham Ayurveda Hospital & Yoga Center | Pandalam, Kerala",
    template: "%s | Thulasi Theertham Ayurveda",
  },
  description:
    "Authentic Kerala Ayurveda hospital in Pandalam offering Panchakarma therapy, Shirodhara, neuromuscular therapy, Garbhini Paricharya prenatal care, diabetes reverse program, varicose vein treatment, yoga and meditation. Consult Dr. P. N. Jayasingh and our team of senior vaidyas. Authorised Vaidyaratnam dealership, separate male and female treatment rooms, fully equipped Panchakarma theatre.",
  keywords: [
    "Ayurveda hospital Kerala",
    "Panchakarma therapy Pandalam",
    "Shirodhara treatment Kerala",
    "Ayurvedic hospital Pandalam",
    "Thulasi Theertham Ayurveda",
    "Kerala Ayurveda treatment",
    "diabetes reverse program Ayurveda",
    "varicose veins Ayurvedic treatment",
    "Garbhini Paricharya prenatal care",
    "neuromuscular therapy Kerala",
    "Ayurvedic doctor Pandalam",
    "yoga and meditation Kerala",
    "Vaidyaratnam medicines",
    "Ayurvedic OPD Central Travancore",
    "best Ayurveda hospital Kerala",
  ],
  authors: [{ name: "Thulasi Theertham Ayurveda Hospital" }],
  creator: "Thulasi Theertham Ayurveda Hospital & Yoga Center",
  publisher: "Thulasi Theertham Ayurveda Hospital & Yoga Center",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Thulasi Theertham Ayurveda Hospital & Yoga Center",
    title: "Thulasi Theertham Ayurveda Hospital & Yoga Center | Pandalam, Kerala",
    description:
      "Authentic Kerala Ayurveda in Pandalam. Panchakarma, Shirodhara, neuromuscular therapy, Garbhini Paricharya, diabetes reverse, varicose vein treatment, yoga and meditation under senior vaidyas. Authorised Vaidyaratnam dealership, separate male and female treatment rooms.",
    images: [
      {
        url: "/images/uploads/about/banner.jpg",
        width: 1200,
        height: 630,
        alt: "Ayurvedic herbs and traditional remedies at Thulasi Theertham Ayurveda Hospital",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Thulasi Theertham Ayurveda Hospital & Yoga Center | Pandalam, Kerala",
    description:
      "Authentic Kerala Ayurveda in Pandalam. Panchakarma, Shirodhara, neuromuscular therapy, prenatal care, diabetes reversal and yoga.",
    images: ["/images/uploads/about/banner.jpg"],
  },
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
  icons: {
    icon: "/images/uploads/logo/ttlogo.png",
    shortcut: "/images/uploads/logo/ttlogo.png",
    apple: "/images/uploads/logo/ttlogo.png",
  },
  category: "Health",
};

export const viewport: Viewport = {
  themeColor: "#2f5d3a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body
        className={`${cormorant.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        <StructuredData />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
