import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://arqnth.com"),
  title: {
    default: "ArqNTH Designs LLP — Architectural Practice",
    template: "%s | ArqNTH Designs LLP",
  },
  description: "An architectural monograph practice cultivating radical spatial discipline, monolithic thermal mass, and timeless modern silence across the Indian subcontinent.",
  keywords: [
    "ArqNTH Designs",
    "Architectural Practice",
    "Nitin Nathani",
    "Aarohi Tandon",
    "Monolithic Architecture",
    "Deccan Basalt",
    "Thermal Mass Architecture",
    "Sustainable Indian Architecture",
    "Architectural Monograph",
    "Contemporary Architecture India",
  ],
  authors: [{ name: "ArqNTH Designs LLP", url: "https://arqnth.com" }],
  creator: "ArqNTH Designs LLP",
  publisher: "ArqNTH Designs LLP",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "ArqNTH Designs LLP — Architectural Practice",
    description: "An architectural monograph practice cultivating radical spatial discipline, monolithic thermal mass, and timeless modern silence.",
    url: "https://arqnth.com",
    siteName: "ArqNTH Designs LLP",
    images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1jBr-y3v5ADJnd0DOvuA1Di2Mq7szUobm6h-YBhxa4UmFA6YQF38NBlRb56JL9Yar5fEc_enkdQOciYE4d9JV2UiFEXj7_V903se6uSNSyF6BquzDDjoDlS3LjGLyvFUi2MfutPT7KwOTShK2K_r_TxqizYjHgUoxY2BVHR_14Wu2Rw2KLLY1b5LdyRb-3UbTTLq9oOzSAbDARBnwOqRQ31epjmbPPaUXa0BnNPco",
        width: 1200,
        height: 630,
        alt: "The Monolith House — ArqNTH Designs LLP",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ArqNTH Designs LLP — Architectural Practice",
    description: "Architectural monograph practice cultivating radical spatial discipline and monolithic thermal mass.",
    images: ["https://lh3.googleusercontent.com/aida-public/AB6AXuD1jBr-y3v5ADJnd0DOvuA1Di2Mq7szUobm6h-YBhxa4UmFA6YQF38NBlRb56JL9Yar5fEc_enkdQOciYE4d9JV2UiFEXj7_V903se6uSNSyF6BquzDDjoDlS3LjGLyvFUi2MfutPT7KwOTShK2K_r_TxqizYjHgUoxY2BVHR_14Wu2Rw2KLLY1b5LdyRb-3UbTTLq9oOzSAbDARBnwOqRQ31epjmbPPaUXa0BnNPco"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ArchitecturalFirm",
    "name": "ArqNTH Designs LLP",
    "alternateName": "ArqNTH",
    "url": "https://arqnth.com",
    "logo": "https://lh3.googleusercontent.com/aida/AEtjO1V3drCV59RrALdxPthIvo6KaytXDR8PVrkcr9XJouR8biwMJKqB6jtWuIaZ9af4w7GwF3wd9k6OATNMEMSoBUEzxMSrPxAhRhgkhkcvyJY65Wxz5ec2XwH5D2Vkia4TUajb4zDfF1B3iW05g0W-RokhXxV5YcpB2oGiCe9rDHwTMJQUdQaFbQjGrl05QdWbKOP3XhsI7hiRNwJoFjaPRTd3Jx7En6JX8QmShfwiWT9bLQ",
    "description": "An architectural monograph practice cultivating radical spatial discipline, monolithic thermal mass, and timeless modern silence across the Indian subcontinent.",
    "foundingDate": "2014",
    "founders": [
      {
        "@type": "Person",
        "name": "Nitin Nathani",
        "jobTitle": "Founding Partner & Principal Architect"
      },
      {
        "@type": "Person",
        "name": "Aarohi Tandon",
        "jobTitle": "Founding Partner & Technical Director"
      }
    ],
    "address": [
      {
        "@type": "PostalAddress",
        "streetAddress": "14 Barakhamba Road, Connaught Place",
        "addressLocality": "New Delhi",
        "postalCode": "110001",
        "addressCountry": "IN"
      },
      {
        "@type": "PostalAddress",
        "streetAddress": "42 Lavelle Road, Shanthala Nagar",
        "addressLocality": "Bengaluru",
        "postalCode": "560001",
        "addressCountry": "IN"
      }
    ],
    "sameAs": [
      "https://instagram.com/arqnth",
      "https://linkedin.com/company/arqnth",
      "https://archdaily.com",
      "https://divisare.com"
    ]
  };

  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-background text-on-surface antialiased font-light selection:bg-charcoal selection:text-canvas">
        {children}
      </body>
    </html>
  );
}
