import type { Metadata } from "next";
import { Geist } from "next/font/google";
import localFont from "next/font/local";
import CartDrawer from "@/components/cart/CartDrawer";
import { CartProvider } from "@/components/cart/CartProvider";
import SiteFooter from "@/components/site/SiteFooter";
import SiteNav from "@/components/site/SiteNav";
import { allowIndexing, siteUrl } from "@/content/site";
import Analytics from "@/components/site/Analytics";
import JsonLd from "@/components/site/JsonLd";
import { gtmId } from "@/content/integrations";
import { contact } from "@/content/surfaces";
import { Suspense } from "react";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

const serifDisplay = localFont({
  variable: "--font-serif-display",
  src: [
    { path: "./fonts/CormorantGaramond-normal.woff2", weight: "400 600", style: "normal" },
    { path: "./fonts/CormorantGaramond-italic.woff2", weight: "400 600", style: "italic" },
  ],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  // "./" resolves to each page's own path
  alternates: { canonical: "./" },
  robots: allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  openGraph: { type: "website", siteName: "Atelier Surfaces", locale: "en_US" },
  title: {
    default: "Architectural Surface Distributor in Georgia | Atelier Surfaces",
    template: "%s | Atelier Surfaces",
  },
  description:
    "Georgia distributor of premium architectural surfaces. Porcelain slabs, samples, project quotes and trade pricing for fabricators, designers and builders.",
  applicationName: "Atelier Surfaces",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${serifDisplay.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <JsonLd
          data={{
            "@type": "HomeAndConstructionBusiness",
            name: "Atelier Surfaces",
            url: siteUrl,
            logo: `${siteUrl}/brand/atelier-surfaces-logo.png`,
            image: `${siteUrl}/opengraph-image.jpg`,
            telephone: contact.phone,
            email: contact.email,
            address: {
              "@type": "PostalAddress",
              streetAddress: "1395 Chattahoochee Avenue",
              addressLocality: "Atlanta",
              addressRegion: "GA",
              postalCode: "30318",
              addressCountry: "US",
            },
            areaServed: "Georgia",
          }}
        />
        {gtmId && <Analytics id={gtmId} />}
        <CartProvider>
          {/* Suspense: the menu reads the URL, which is unknown ahead of time on portal record pages. */}
          <Suspense fallback={<div className="h-20 lg:h-32" />}>
            <SiteNav />
          </Suspense>
          <main id="top" className="flex-1">{children}</main>
          <SiteFooter />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
