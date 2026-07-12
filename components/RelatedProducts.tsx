import { ProductCard } from "@/components/ProductCard";
import { Product, products } from "@/data/products";

export function RelatedProducts({ product }: { product: Product }) {
  const related = products.filter((item) => item.id !== product.id).slice(0, 3);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.16em] text-graphite/60">More from Cric Store</p>
          <h2 className="mt-2 text-3xl font-black text-ink">Related products</h2>
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </section>
  );
}
