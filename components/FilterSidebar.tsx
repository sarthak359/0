"use client";

import { categories } from "@/data/products";

type FilterSidebarProps = {
  category: string;
  onCategoryChange: (value: string) => void;
  sort: string;
  onSortChange: (value: string) => void;
};

export function FilterSidebar({ category, onCategoryChange, sort, onSortChange }: FilterSidebarProps) {
  return (
    <aside className="rounded-lg border border-ink/10 bg-white p-5 shadow-premium">
      <div className="grid gap-6">
        <label>
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.14em] text-graphite/60">Category</span>
          <select
            value={category}
            onChange={(event) => onCategoryChange(event.target.value)}
            className="h-11 w-full rounded border border-ink/10 bg-white px-3 text-sm font-semibold text-ink outline-none focus:border-ink focus:ring-4 focus:ring-ink/10"
          >
            <option value="All">All shoes</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span className="mb-2 block text-xs font-black uppercase tracking-[0.14em] text-graphite/60">Sort</span>
          <select
            value={sort}
            onChange={(event) => onSortChange(event.target.value)}
            className="h-11 w-full rounded border border-ink/10 bg-white px-3 text-sm font-semibold text-ink outline-none focus:border-ink focus:ring-4 focus:ring-ink/10"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
            <option value="name">Name</option>
          </select>
        </label>
      </div>
    </aside>
  );
}
