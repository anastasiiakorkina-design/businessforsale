import type { Metadata } from "next";
import "./globals.css";
import LoadingScreen from "@/components/LoadingScreen";

export const metadata: Metadata = {
  title: "CSTONE — Scotland's Premier Business Acquisition Network",
  description: "CSTONE connects ambitious buyers with Scotland's finest business opportunities. Expert M&A advisory, confidential listings, and premium exit strategies across Scotland.",
  keywords: "business for sale Scotland, buy a business Scotland, sell a business Scotland, M&A advisory Scotland, business acquisition, business broker Edinburgh, Glasgow, Aberdeen",
  authors: [{ name: "CSTONE Advisory" }],
  openGraph: {
    title: "CSTONE — Scotland's Premier Business Acquisition Network",
    description: "Connecting buyers with Scotland's best business opportunities. £2.4B+ in transactions.",
    url: "https://cstone.co.uk",
    siteName: "CSTONE",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "CSTONE — Scotland's Premier Business Acquisition Network",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CSTONE — Scotland's Premier Business Acquisition Network",
    description: "Connecting buyers with Scotland's best business opportunities.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "CSTONE",
  "description": "Scotland's Premier Business Acquisition Network",
  "url": "https://cstone.co.uk",
  "logo": "https://cstone.co.uk/logo.png",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Edinburgh",
    "addressRegion": "Scotland",
    "addressCountry": "GB"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+44-131-XXX-XXXX",
    "contactType": "customer service",
    "areaServed": "GB",
    "availableLanguage": "English"
  },
  "sameAs": [
    "https://www.linkedin.com/company/cstone",
    "https://twitter.com/cstoneadvisory"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="min-h-full bg-[#020617] text-white antialiased overflow-x-hidden">
        <LoadingScreen />
        {children}
      </body>
    </html>
  );
}
