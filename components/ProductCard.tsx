"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Badge } from "@/components/Badge";
import { Product, formatPrice, getProductPath } from "@/data/products";
import { ProductImage } from "./ProductImage";

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.35 }}
      className="group overflow-hidden rounded-lg border border-ink/10 bg-white shadow-premium"
    >
      <Link href={getProductPath(product)} className="block" aria-label={`View ${product.name}`}>
        <div className="relative aspect-[4/3] overflow-hidden bg-court">
          <ProductImage
            product={product}
            alt={`${product.name} cricket shoe`}
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute left-3 top-3 flex flex-wrap gap-2">
            {product.badges.slice(0, 2).map((badge) => (
              <Badge key={badge} label={badge} />
            ))}
          </div>
        </div>
        <div className="p-5">
          <div className="mb-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-graphite/60">{product.category}</p>
            <h2 className="mt-1 text-lg font-black text-ink">{product.name}</h2>
            <p className="mt-1 text-xs font-semibold text-graphite/70">{product.subtitle}</p>
            <p className="mt-3 text-lg font-black text-ink">{formatPrice(product.price)}</p>
          </div>
          <p className="min-h-12 text-sm leading-6 text-graphite">{product.shortDescription}</p>
          <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4 text-sm">
            <span className="font-semibold text-graphite">UK {product.sizes.join(" / ")}</span>
            <span className="font-black text-ink">View details</span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
