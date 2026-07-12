"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Product, getProductImageVariants } from "@/data/products";

type ProductImageProps = {
  product: Product;
  index?: number;
  alt: string;
  priority?: boolean;
  sizes: string;
  className?: string;
};

export function ProductImage({ product, index = 0, alt, priority, sizes, className }: ProductImageProps) {
  const imageVariants = getProductImageVariants(product, index);
  const [variantIndex, setVariantIndex] = useState(0);

  useEffect(() => {
    setVariantIndex(0);
  }, [product.id, index]);

  const src = imageVariants[variantIndex] ?? imageVariants[0];

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes={sizes}
      className={className}
      onError={() => {
        setVariantIndex((current) => Math.min(current + 1, imageVariants.length - 1));
      }}
    />
  );
}