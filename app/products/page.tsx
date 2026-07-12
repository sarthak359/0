import type { Metadata } from "next";
import { ProductGrid } from "@/components/ProductGrid";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse Cric Store cricket rubber studs, metal spikes, casuals, sunglasses, and iPhone covers.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-black uppercase tracking-[0.16em] text-graphite/60">Catalogue</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight text-ink sm:text-5xl">Cric Store collection</h1>
        <p className="mt-4 text-base leading-7 text-graphite">
          Browse cricket rubber studs, metal spikes, casuals, Oakley sunglasses, and iPhone covers. Order any product on WhatsApp.
        </p>
      </div>
      <ProductGrid />
    </section>
  );
}
