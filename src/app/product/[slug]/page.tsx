import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/AddToCart";
import { Gallery } from "@/components/Gallery";
import { CheckIcon, ReturnIcon, StarIcon, TruckIcon } from "@/components/Icons";
import { photoSources } from "@/components/Photo";
import { ProductArt } from "@/components/ProductArt";
import { ProductCard } from "@/components/ProductCard";
import { formatMoney } from "@/lib/format";
import { getMarket } from "@/lib/market";
import { findProduct, getCatalog } from "@/lib/catalog";
import { categories } from "@/lib/products";
import { fulfilment, markets, site, siteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };


export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await findProduct((await params).slug, await getMarket());
  if (!product) return {};
  const description = product.description.length > 160 ? `${product.description.slice(0, 157).trimEnd()}…` : product.description;
  const image = product.image ? photoSources(product.image).src : undefined;
  return {
    title: product.name,
    description,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: { title: product.name, description, type: "website", url: `/product/${product.slug}`, ...(image ? { images: [{ url: image }] } : {}) },
    twitter: { card: "summary_large_image", title: product.name, description },
    ...(product.hidden || product.comingSoon ? { robots: { index: false, follow: false } } : {}),
  };
}

export default async function ProductPage({ params }: Props) {
  const market = markets[await getMarket()];
  const money = (n: number) => formatMoney(n, market.currency);
  const product = await findProduct((await params).slug, market.code);
  if (!product) notFound();
  const products = await getCatalog(market.code);

  const f = fulfilment[product.source];
  const category = categories.find((c) => c.id === product.category)!;
  const related = [
    ...products.filter((p) => p.slug !== product.slug && p.category === product.category),
    ...products.filter((p) => p.slug !== product.slug && p.category !== product.category && p.featured),
  ].slice(0, 4);

  const abs = (u: string) => (u.startsWith("/") ? `${siteUrl}${photoSources(u).src}` : u);
  const url = `${siteUrl}/product/${product.slug}`;
  const buyable = product.available && !product.comingSoon;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${url}#product`,
        name: product.name,
        description: product.description,
        brand: { "@type": "Brand", name: site.name },
        category: category.name,
        ...(product.image ? { image: [product.image, ...(product.gallery ?? [])].map(abs) } : {}),
        ...(buyable
          ? {
              offers: {
                "@type": "Offer",
                url,
                price: product.price.toFixed(2),
                priceCurrency: market.currency,
                itemCondition: "https://schema.org/NewCondition",
                availability: "https://schema.org/InStock",
                eligibleRegion: { "@type": "Country", name: market.code },
                seller: { "@type": "Organization", name: site.name },
                shippingDetails: {
                  "@type": "OfferShippingDetails",
                  shippingRate: { "@type": "MonetaryAmount", value: 0, currency: market.currency },
                  shippingDestination: { "@type": "DefinedRegion", addressCountry: market.code },
                },
              },
            }
          : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: category.name, item: `${siteUrl}/shop?category=${category.id}` },
          { "@type": "ListItem", position: 3, name: product.name, item: url },
        ],
      },
    ],
  };

  return (
    <div className="container-x pt-8 lg:pt-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <nav className="flex min-w-0 items-center gap-1.5 text-xs text-ink-faint" aria-label="Breadcrumb">
        <Link href="/" className="shrink-0 hover:text-ink">Home</Link>
        <span aria-hidden>/</span>
        <Link href={`/shop?category=${category.id}`} className="shrink-0 hover:text-ink">{category.name}</Link>
        <span aria-hidden>/</span>
        <span className="min-w-0 truncate text-ink-soft" aria-current="page">{product.name}</span>
      </nav>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-20 [&>*]:min-w-0">
        {product.image && product.gallery ? (
          <Gallery images={[product.image, ...product.gallery]} name={product.name} />
        ) : (
          <div className="grid gap-4 sm:grid-cols-[1fr_1fr]">
          <div className="aspect-[4/5] overflow-hidden rounded-[28px] bg-shell sm:col-span-2 sm:aspect-square">
            <ProductArt product={product} />
          </div>
          <div className="hidden aspect-square overflow-hidden rounded-3xl bg-shell sm:block">
            <ProductArt product={product} className="scale-[1.7]" />
          </div>
          <div className="hidden aspect-square flex-col justify-between rounded-3xl bg-forest-deep p-8 text-cream sm:flex">
            <p className="eyebrow !text-cream/75">{f.label}</p>
            <p className="display text-4xl leading-[1.05]">
              {product.source === "house"
                ? "Designed by us, made with partners we know by name."
                : "Chosen by us, shipped to you by the maker."}
            </p>
          </div>
          </div>
        )}

        <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{f.label} · {category.name}</p>
          <h1 className="display mt-4 text-balance break-words text-[2.5rem] leading-[1.02] sm:text-6xl">{product.name}</h1>
          <p className="mt-3 text-ink-soft">{product.subtitle}</p>

          {!product.comingSoon && product.rating && product.reviews ? (
          <div className="mt-5 flex items-center gap-2 text-sm">
            <span className="flex text-bronze" aria-hidden>
              {Array.from({ length: 5 }).map((_, i) => (
                <StarIcon key={i} className={i < Math.round(product.rating!) ? "" : "opacity-25"} />
              ))}
            </span>
            <span>{product.rating!.toFixed(1)}</span>
            <span className="text-ink-faint">({product.reviews} reviews)</span>
          </div>
          ) : null}

          {product.available && !product.comingSoon && (
            <p className="mt-7 flex items-baseline gap-3">
              <span className="display text-5xl tabular-nums">{money(product.price)}</span>
              {product.compareAt && <s className="text-lg text-ink-faint">{money(product.compareAt)}</s>}
            </p>
          )}

          <p className="mt-6 break-words leading-relaxed text-ink-soft">{product.description}</p>

          {product.notes && (
            <div role="note" className="mt-5 flex gap-3 rounded-xl border border-bronze/30 bg-bronze/[0.07] px-4 py-3 text-sm leading-relaxed">
              <span aria-hidden className="mt-0.5 font-semibold text-bronze">!</span>
              <span className="break-words">{product.notes.join(" ")}</span>
            </div>
          )}

          {product.comingSoon ? (
            <div className="mt-9 rounded-2xl border border-line p-6" role="status">
              <p className="text-[15px] font-medium">Coming soon</p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                This product isn&apos;t available to order yet. Browse what you can buy today.
              </p>
              <Link href="/shop" className="btn btn-outline mt-5">
                Browse what&apos;s available
              </Link>
            </div>
          ) : product.available ? (
            <div className="mt-9">
              <AddToCart product={product} />
            </div>
          ) : (
            <div className="mt-9 rounded-2xl border border-line p-6" role="status">
              <p className="text-[15px] font-medium">
                Not available in the {market.label} yet
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">
                This product is currently sold to customers in {product.markets?.map((m) => markets[m].label).join(" and ")} only.
              </p>
              <Link href="/shop" className="btn btn-outline mt-5">
                Browse what&apos;s available
              </Link>
            </div>
          )}

          {product.available && !product.comingSoon && (
          <ul className="mt-8 space-y-3 rounded-2xl bg-shell p-6 text-sm">
            <li className="flex gap-3"><TruckIcon className="mt-0.5 shrink-0 text-forest" /><span><span className="font-medium">{f.shipping}.</span> {f.delivery}.</span></li>
            <li className="flex gap-3"><ReturnIcon className="mt-0.5 shrink-0 text-forest" /><span>30-day returns and free shipping on every order.</span></li>
          </ul>
          )}

          <div className="mt-8 divide-y divide-line border-y border-line">
            <details open className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium">
                Details <span className="text-xl font-light transition-transform group-open:rotate-45">+</span>
              </summary>
              <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
                {product.details.map((d) => (
                  <li key={d} className="flex gap-2.5"><CheckIcon width={16} height={16} className="mt-0.5 shrink-0 text-forest" /><span className="min-w-0 break-words">{d}</span></li>
                ))}
              </ul>
            </details>
            {product.steps && (
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium">
                  How to use <span className="text-xl font-light transition-transform group-open:rotate-45">+</span>
                </summary>
                <ol className="mt-4 space-y-3 text-sm text-ink-soft">
                  {product.steps.map((st, i) => (
                    <li key={st} className="flex gap-3">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-shell text-xs font-medium text-ink">{i + 1}</span>
                      <span className="min-w-0 break-words pt-0.5">{st}</span>
                    </li>
                  ))}
                </ol>
              </details>
            )}
            {product.box && (
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium">
                  What&apos;s in the box <span className="text-xl font-light transition-transform group-open:rotate-45">+</span>
                </summary>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
                  {product.box.map((b) => (
                    <li key={b} className="flex gap-2.5"><CheckIcon width={16} height={16} className="mt-0.5 shrink-0 text-forest" /><span className="min-w-0 break-words">{b}</span></li>
                  ))}
                </ul>
              </details>
            )}
            {product.safety && (
              <details className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium">
                  Safety information <span className="text-xl font-light transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">{product.safety}</p>
              </details>
            )}
            <details className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium">
                Shipping &amp; returns <span className="text-xl font-light transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                {f.shipping}. {f.delivery}, with tracking sent by email. If it isn&apos;t right, return it within 30 days
                for a full refund — email {site.supportEmail} or call {site.phone} and we&apos;ll arrange it.
              </p>
            </details>
          </div>
        </div>
      </div>

      {product.highlights && (
        <section className="mt-16 rounded-[28px] bg-shell px-6 py-12 sm:mt-24 sm:px-12 lg:py-20">
          <p className="eyebrow">Why you&apos;ll love it</p>
          <h2 className="display mt-4 max-w-[18ch] break-words text-4xl sm:text-6xl">{product.name}</h2>
          <div className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {product.highlights.map((h, i) => (
              <div key={h.title} className="border-t border-line pt-6">
                <span className="eyebrow">0{i + 1}</span>
                <h3 className="mt-3 text-[17px] font-medium">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{h.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="pt-16 sm:pt-24">
        <h2 className="display text-4xl sm:text-6xl">You may also like</h2>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
          {related.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>
    </div>
  );
}
