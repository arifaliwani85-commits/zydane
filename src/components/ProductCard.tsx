"use client";

import Link from "next/link";
import { useCart } from "@/lib/cart";
import { useMarket } from "@/lib/market-client";
import type { Product } from "@/lib/products";
import { fulfilment } from "@/lib/site";
import { ProductArt } from "./ProductArt";

export function ProductCard({ product }: { product: Product & { comingSoon?: boolean } }) {
  const { add } = useCart();
  const { money } = useMarket();
  const quickAdd = !product.variants;
  const soon = Boolean(product.comingSoon);

  return (
    <article className="group relative">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-shell">
        <Link href={`/product/${product.slug}`} aria-label={product.name} className="block h-full">
          <div className="h-full transition-transform duration-[1200ms] ease-out-soft group-hover:scale-[1.045]">
            <ProductArt product={product} />
          </div>
        </Link>
        {(soon || product.badge) && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-paper/90 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] backdrop-blur">
            {soon ? "Coming soon" : product.badge}
          </span>
        )}
        <div hidden={soon} className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-500 ease-out-soft group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 max-md:hidden">
          {quickAdd ? (
            <button
              onClick={() => add(product.slug)}
              className="h-11 w-full rounded-full bg-ink text-[13px] font-medium text-paper transition-colors hover:bg-forest"
            >
              Add to bag — {money(product.price)}
            </button>
          ) : (
            <Link
              href={`/product/${product.slug}`}
              className="flex h-11 w-full items-center justify-center rounded-full bg-paper/95 text-[13px] font-medium backdrop-blur transition-colors hover:bg-white"
            >
              Choose {product.variants!.label.toLowerCase()}
            </Link>
          )}
        </div>
      </div>
      <div className="mt-3 flex flex-col gap-1.5 sm:mt-4 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
        <div className="min-w-0">
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-ink-faint">
            {fulfilment[product.source].label}
          </p>
          <h3 className="mt-1 line-clamp-2 break-words text-[15px] font-medium leading-snug sm:mt-1.5">
            <Link href={`/product/${product.slug}`}>{product.name}</Link>
          </h3>
          <p className="mt-0.5 line-clamp-1 text-[13px] text-ink-soft">{product.subtitle}</p>
        </div>
        {soon ? (
          <p className="shrink-0 text-[13px] text-ink-faint sm:pt-[22px] sm:text-right">Coming soon</p>
        ) : (
          <p className="shrink-0 text-[15px] font-medium tabular-nums sm:pt-[22px] sm:text-right sm:font-normal">
            {product.compareAt && <s className="mr-1.5 text-[13px] text-ink-faint">{money(product.compareAt)}</s>}
            {money(product.price)}
          </p>
        )}
      </div>
    </article>
  );
}
