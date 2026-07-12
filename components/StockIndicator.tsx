export function StockIndicator({ stock }: { stock: number }) {
  const state = stock === 0 ? "Out of stock" : stock <= 3 ? "Low stock" : "In stock";
  const color = stock === 0 ? "bg-signal" : stock <= 3 ? "bg-amber-400" : "bg-emerald-500";

  return (
    <span className="inline-flex items-center gap-2 text-sm font-semibold text-graphite">
      <span className={`size-2 rounded-full ${color}`} aria-hidden="true" />
      {state}
    </span>
  );
}
