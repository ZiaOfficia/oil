import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import { ViewTransition } from "react";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { Analytics } from "@/components/Analytics";
import { site } from "@/lib/site";

const head = Archivo({ variable: "--font-head", subsets: ["latin"], axes: ["wdth"] });
const body = Inter({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.legalName, locale: "en_AE", images: ["/img/photo-f5621984.jpg"] },
  twitter: { card: "summary_large_image" },
  verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION }, // Google Search Console
  other: { "page-type": "service", "site-kind": "other" },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.legalName,
  alternateName: site.name,
  url: site.url,
  email: site.email,
  telephone: site.phone,
  address: { "@type": "PostalAddress", addressCountry: "AE", streetAddress: site.address },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-type="service" className={`${head.variable} ${body.variable} antialiased`}>
      <body className="min-h-dvh flex flex-col">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        <Header />
        <ViewTransition>
          <main className="flex-1">{children}</main>
        </ViewTransition>
        <Footer />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}
