import type { Metadata } from "next";
import Link from "next/link";
import { getCatalog } from "@/lib/catalog";
import { getMarket } from "@/lib/market";
import { categories } from "@/lib/products";

export const metadata: Metadata = {
  title: "Site map",
  description: "Every page on Zydane in one place.",
  alternates: { canonical: "/site-map" },
};

export default async function SiteMapPage() {
  const products = (await getCatalog(await getMarket())).filter((p) => !p.comingSoon);
  const link = "link-underline text-ink-soft hover:text-ink";
  return (
    <div className="container-x py-16 lg:py-24">
      <p className="eyebrow">Find your way</p>
      <h1 className="display mt-4 text-5xl sm:text-6xl">Site map</h1>
      <div className="mt-12 grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
        <section>
          <h2 className="text-sm font-medium">Main pages</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/" className={link}>Home</Link></li>
            <li><Link href="/shop" className={link}>Shop everything</Link></li>
            <li><Link href="/shop?collection=house" className={link}>The Zydane Line</Link></li>
            <li><Link href="/shop?collection=curated" className={link}>Curated Finds</Link></li>
            <li><Link href="/checkout" className={link}>Checkout</Link></li>
            <li><Link href="/returns" className={link}>Shipping &amp; returns</Link></li>
            <li><Link href="/privacy" className={link}>Privacy policy</Link></li>
            <li><Link href="/terms" className={link}>Terms &amp; conditions</Link></li>
          </ul>
        </section>
        <section>
          <h2 className="text-sm font-medium">Categories</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {categories.map((c) => (
              <li key={c.id}><Link href={`/shop?category=${c.id}`} className={link}>{c.name}</Link></li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-sm font-medium">Products</h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {products.map((p) => (
              <li key={p.slug}><Link href={`/product/${p.slug}`} className={link}>{p.name}</Link></li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
