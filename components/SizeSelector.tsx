"use client";

import { StockIndicator } from "@/components/StockIndicator";
import { Product } from "@/data/products";

type SizeSelectorProps = {
  product: Product;
  selectedSize?: number;
  onSelect: (size: number) => void;
};

export function SizeSelector({ product, selectedSize, onSelect }: SizeSelectorProps) {
  const selectedStock = selectedSize ? product.stock[selectedSize] : undefined;

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-4">
        <h2 className="text-sm font-black uppercase tracking-[0.14em] text-ink">UK Size</h2>
        {selectedStock !== undefined ? <StockIndicator stock={selectedStock} /> : null}
      </div>
      <div className="grid grid-cols-5 gap-2">
        {product.sizes.map((size) => {
          const stock = product.stock[size] ?? 0;
          const disabled = stock === 0;
          return (
            <button
              key={size}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(size)}
              aria-pressed={selectedSize === size}
              className={`h-12 rounded border text-sm font-black transition focus:outline-none focus:ring-4 focus:ring-ink/10 ${
                selectedSize === size
                  ? "border-ink bg-ink text-white"
                  : "border-ink/10 bg-white text-ink hover:border-ink"
              } ${disabled ? "cursor-not-allowed opacity-35 line-through" : ""}`}
            >
              {size}
            </button>
          );
        })}
      </div>
    </div>
  );
}
