import { ProductBadge } from "@/data/products";

const badgeStyles: Record<ProductBadge, string> = {
  "Best Seller": "bg-volt text-ink",
  "New Arrival": "bg-white text-ink ring-1 ring-ink/10",
  Premium: "bg-ink text-white",
  Lightweight: "bg-metal text-ink",
  "Match Ready": "bg-signal text-white",
};

export function Badge({ label }: { label: ProductBadge }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.08em] ${badgeStyles[label]}`}>
      {label}
    </span>
  );
}
