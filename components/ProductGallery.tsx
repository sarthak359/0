"use client";

import { useState } from "react";
import { Product, getProductMedia } from "@/data/products";
import { ProductImage } from "./ProductImage";

export function ProductGallery({ product }: { product: Product }) {
  const media = getProductMedia(product);
  const [selectedMediaIndex, setSelectedMediaIndex] = useState(0);
  const selectedMedia = media[selectedMediaIndex];

  return (
    <div className="grid gap-4">
      <div className="relative aspect-[5/4] overflow-hidden rounded-lg bg-white shadow-premium">
        {selectedMedia?.type === "video" ? (
          <video className="size-full object-cover" controls playsInline preload="metadata">
            <source src={selectedMedia.src} />
            Your browser does not support product video playback.
          </video>
        ) : (
          <ProductImage
            product={product}
            index={selectedMediaIndex}
            alt={selectedMedia?.alt ?? `${product.name} product view`}
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        )}
      </div>
      {media.length > 1 ? (
        <div className="grid grid-cols-4 gap-3 sm:grid-cols-5 lg:grid-cols-4">
          {media.map((item, index) => {
            const isSelected = index === selectedMediaIndex;

            return (
              <button
                key={item.src}
                type="button"
                onClick={() => setSelectedMediaIndex(index)}
                aria-label={`View ${item.type} ${index + 1} of ${media.length} for ${product.name}`}
                aria-pressed={isSelected}
                className={`relative aspect-square overflow-hidden rounded-md border transition ${isSelected
                  ? "border-ink ring-2 ring-ink/80"
                  : "border-ink/10 hover:border-ink/30"
                  }`}
              >
                {item.type === "video" ? (
                  <span className="grid size-full place-items-center bg-ink text-xs font-black text-white">VIDEO</span>
                ) : (
                  <ProductImage product={product} index={index} alt={item.alt} sizes="120px" className="object-cover" />
                )}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
