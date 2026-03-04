import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "LKG Infosolutions — Smart Payment & Billing Solutions | FASTag, UPI, QR Payments",
    template: "%s | LKG Infosolutions",
  },
  description:
    "LKG Infosolutions Private Limited offers FASTag billing, digital payments, QR code solutions, and business payouts across 20+ states in India. 18,000+ happy users.",
  keywords: [
    "FASTag billing",
    "digital payments India",
    "QR code payments",
    "BBPS",
    "payment solutions Rajasthan",
    "LKG Infosolutions",
    "business payouts",
    "toll payment solutions",
    "UPI payments",
    "bill payment platform",
  ],
  authors: [{ name: "LKG Infosolutions Private Limited" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "LKG Infosolutions",
    title: "LKG Infosolutions — Smart Payment & Billing Solutions",
    description:
      "FASTag billing, digital payments, QR code solutions, and business payouts across 20+ states in India.",
  },
  twitter: {
    card: "summary_large_image",
    title: "LKG Infosolutions — Smart Payment & Billing Solutions",
    description:
      "FASTag billing, digital payments, QR code solutions, and business payouts across 20+ states in India.",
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
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "LKG Infosolutions Private Limited",
    alternateName: "LKG Infosolutions",
    url: "https://lkginfopl.in",
    logo: "https://lkginfopl.in/assets/images/lkg-logo.png",
    description:
      "Smart Payment & Billing Solutions for Modern India — FASTag, digital payments, QR codes, and business payouts.",
    foundingDate: "2020",
    address: {
      "@type": "PostalAddress",
      streetAddress: "47 D Block",
      addressLocality: "Sri Ganganagar",
      addressRegion: "Rajasthan",
      postalCode: "335001",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9829063598",
      contactType: "customer service",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [],
  };

  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
