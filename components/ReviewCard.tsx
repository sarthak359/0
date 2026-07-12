type ReviewCardProps = {
  name: string;
  role: string;
  quote: string;
};

export function ReviewCard({ name, role, quote }: ReviewCardProps) {
  return (
    <figure className="rounded-lg border border-ink/10 bg-white p-6 shadow-premium">
      <blockquote className="text-base leading-7 text-graphite">&ldquo;{quote}&rdquo;</blockquote>
      <figcaption className="mt-6">
        <p className="font-black text-ink">{name}</p>
        <p className="text-sm font-semibold text-graphite/70">{role}</p>
      </figcaption>
    </figure>
  );
}
