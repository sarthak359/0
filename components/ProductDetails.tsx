"use client";

import { useState } from "react";
import { SizeSelector } from "@/components/SizeSelector";
import { ProductLinkButton } from "@/components/ProductLinkButton";
import { Badge } from "@/components/Badge";
import { Product, formatPrice } from "@/data/products";

export function ProductDetails({ product }: { product: Product }) {
  const firstAvailable = product.sizes.find((size) => product.stock[size] > 0);
  const [selectedSize, setSelectedSize] = useState<number | undefined>(firstAvailable);

  return (
    <div className="lg:sticky lg:top-28">
      <div className="mb-4 flex flex-wrap gap-2">
        {product.badges.map((badge) => (
          <Badge key={badge} label={badge} />
        ))}
      </div>
      <p className="text-sm font-black uppercase tracking-[0.16em] text-graphite/60">{product.category}</p>
      <h1 className="mt-2 text-4xl font-black tracking-tight text-ink sm:text-5xl">{product.name}</h1>
      <p className="mt-3 text-sm font-bold uppercase tracking-[0.12em] text-graphite/70">{product.subtitle}</p>
      <p className="mt-4 text-3xl font-black text-ink">{formatPrice(product.price)}</p>
      <p className="mt-5 text-base leading-7 text-graphite">{product.longDescription}</p>
      <div className="mt-8">
        <SizeSelector product={product} selectedSize={selectedSize} onSelect={setSelectedSize} />
      </div>
      <div className="mt-8">
        <ProductLinkButton product={product} size={selectedSize} />
      </div>
      <div className="mt-8 grid gap-3 rounded-lg border border-ink/10 bg-white p-5 shadow-premium">
        <h2 className="text-sm font-black uppercase tracking-[0.14em] text-ink">Specifications</h2>
        {[
          ["Brand", product.brand],
          ["Weight", product.weight],
          ["Material", product.material],
          ["Colors", product.colorOptions.join(", ")],
        ].map(([label, value]) => (
          <div key={label} className="flex justify-between gap-4 border-t border-ink/10 pt-3 text-sm">
            <span className="font-semibold text-graphite">{label}</span>
            <span className="max-w-[65%] text-right font-bold text-ink">{value}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-lg border border-ink/10 bg-white p-5 shadow-premium">
        <h2 className="text-sm font-black uppercase tracking-[0.14em] text-ink">Features</h2>
        <ul className="mt-4 grid gap-3">
          {product.features.map((feature) => (
            <li key={feature} className="flex gap-3 text-sm font-semibold text-graphite">
              <span className="mt-1 size-2 rounded-full bg-volt" aria-hidden="true" />
              {feature}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
