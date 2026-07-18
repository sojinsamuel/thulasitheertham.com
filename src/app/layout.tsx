import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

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

export const metadata: Metadata = {
  title: "Thulasi Theertham Ayurveda Hospital & Yoga Center | Authentic Kerala Ayurveda",
  description:
    "Thulasi Theertham Ayurveda Hospital & Yoga Center in Pandalam, Kerala — authentic Panchakarma, Shirodhara, neuromuscular therapy, prenatal care, diabetes reversal, yoga & meditation. Healing rooted in 5,000 years of Ayurvedic wisdom.",
  keywords: [
    "Ayurveda",
    "Kerala Ayurveda",
    "Panchakarma",
    "Shirodhara",
    "Yoga Center",
    "Pandalam",
    "Thulasi Theertham",
    "Ayurvedic Hospital",
    "Neuromuscular Therapy",
    "Diabetes Reversal",
  ],
  authors: [{ name: "Thulasi Theertham Ayurveda" }],
  openGraph: {
    title: "Thulasi Theertham Ayurveda Hospital & Yoga Center",
    description:
      "Authentic Kerala Ayurveda in Pandalam — Panchakarma, Shirodhara, yoga & holistic healing.",
    siteName: "Thulasi Theertham Ayurveda",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${cormorant.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
