"use client";

import { Product, getProductPath } from "@/data/products";
import { getWhatsAppOrderUrl, siteConfig } from "@/lib/site";

type ProductLinkButtonProps = {
  product: Product;
  size?: number;
  sticky?: boolean;
};

export function ProductLinkButton({ product, size, sticky = false }: ProductLinkButtonProps) {
  const href = getWhatsAppOrderUrl({
    id: product.id,
    name: product.name,
    price: product.price,
    size,
    colors: product.colorOptions,
    productUrl: `${siteConfig.url}${getProductPath(product)}`,
  });

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Order ${product.name} on WhatsApp`}
      className={`inline-flex h-12 items-center justify-center rounded-full bg-emerald-500 px-6 text-sm font-black text-white shadow-premium transition hover:-translate-y-0.5 hover:bg-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-300 ${
        sticky ? "w-full" : ""
      }`}
    >
      Order on WhatsApp
    </a>
  );
}
