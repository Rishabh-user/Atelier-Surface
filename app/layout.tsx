import type { Metadata } from "next";
import { Geist } from "next/font/google";
import localFont from "next/font/local";
import CartDrawer from "@/components/cart/CartDrawer";
import { CartProvider } from "@/components/cart/CartProvider";
import SiteFooter from "@/components/site/SiteFooter";
import SiteNav from "@/components/site/SiteNav";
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
  title: {
    default: "Atelier Surfaces | Florim Stone Porcelain Slabs in Atlanta",
    template: "%s | Atelier Surfaces",
  },
  description:
    "Italian 12 mm porcelain slabs by Florim Stone, 63″ × 126″, made in Italy. Samples, slab selection and trade pricing from Atelier Surfaces in Atlanta, Georgia.",
  applicationName: "Atelier Surfaces",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${serifDisplay.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <CartProvider>
          <SiteNav />
          <main id="top" className="flex-1">{children}</main>
          <SiteFooter />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
