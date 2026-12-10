import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/instrument-serif/400-italic.css";
import "./globals.css";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CartProvider } from "@/lib/cart";
import { getCartCatalog } from "@/lib/catalog";
import { getMarket } from "@/lib/market";
import { MarketProvider } from "@/lib/market-client";
import { markets, site, siteUrl } from "@/lib/site";

export const viewport: Viewport = {
  themeColor: "#f6f3ec",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
    type: "website",
    siteName: site.name,
    url: "/",
    images: [{ url: "/products/potion-kit/6-1100.webp", width: 1100, height: 1100, alt: "The Zydane Fairy Potion Kit" }],
  },
  twitter: { card: "summary_large_image", title: `${site.name} — ${site.tagline}`, description: site.description },
};

const orgLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#org`,
      name: site.name,
      legalName: "Zydane Ltd",
      url: siteUrl,
      email: site.supportEmail,
      telephone: site.phone,
      contactPoint: [{ "@type": "ContactPoint", contactType: "customer support", email: site.supportEmail, telephone: site.phone, areaServed: ["GB", "US"], availableLanguage: "en" }],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#site`,
      url: siteUrl,
      name: site.name,
      description: site.description,
      publisher: { "@id": `${siteUrl}/#org` },
    },
  ],
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const code = await getMarket();
  const catalog = await getCartCatalog(code);
  return (
    <html lang={markets[code].locale} className={GeistSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd).replace(/</g, "\\u003c") }} />
      </head>
      <body>
        <MarketProvider code={code}>
        <CartProvider catalog={catalog}>
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-paper">
            Skip to content
          </a>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
        </MarketProvider>
      </body>
    </html>
  );
}
