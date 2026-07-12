"use client";

import { useMemo, useState } from "react";
import { FilterSidebar } from "@/components/FilterSidebar";
import { ProductCard } from "@/components/ProductCard";
import { SearchBar } from "@/components/SearchBar";
import { products } from "@/data/products";

export function ProductGrid() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("featured");

  const visibleProducts = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesSearch = [product.name, product.subtitle, product.category, product.shortDescription, ...product.colorOptions]
        .join(" ")
        .toLowerCase()
        .includes(normalized);
      return matchesCategory && matchesSearch;
    });

    return [...filtered].sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "name") return a.name.localeCompare(b.name);
      return 0;
    });
  }, [category, query, sort]);

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
      <FilterSidebar category={category} onCategoryChange={setCategory} sort={sort} onSortChange={setSort} />
      <div>
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="w-full sm:max-w-md">
            <SearchBar value={query} onChange={setQuery} />
          </div>
          <p className="text-sm font-semibold text-graphite">{visibleProducts.length} products</p>
        </div>
        {visibleProducts.length ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-ink/10 bg-white p-10 text-center shadow-premium">
            <h2 className="text-xl font-black text-ink">No products found</h2>
            <p className="mt-2 text-sm text-graphite">Try a different search or category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
