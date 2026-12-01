"use client";

import { useState } from "react";

/** Product photo gallery: one large image with a row of selectable thumbnails. */
export function Gallery({ images, name }: { images: string[]; name: string }) {
  const [active, setActive] = useState(0);

  return (
    <div className="min-w-0">
      <div className="aspect-square overflow-hidden rounded-[28px] bg-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={images[active]}
          alt={`${name}, photo ${active + 1} of ${images.length}`}
          className="h-full w-full object-contain"
        />
      </div>
      <div className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 py-1.5 [scrollbar-width:none] sm:mx-0 sm:gap-3 sm:px-0 [&::-webkit-scrollbar]:hidden">
        {images.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show photo ${i + 1}`}
            aria-pressed={active === i}
            className={`aspect-square w-[68px] shrink-0 overflow-hidden rounded-xl bg-white ring-offset-2 ring-offset-paper transition sm:w-20 ${
              active === i ? "ring-2 ring-ink" : "opacity-70 hover:opacity-100"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
