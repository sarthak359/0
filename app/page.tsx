import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { ReviewCard } from "@/components/ReviewCard";
import { categories, products } from "@/data/products";
const reviews = [
  {
    name: "Saurabh",
    role: "Club Cricketer",
    quote:
      "Excellent grip and comfort right from the first match. The shoes feel lightweight while providing great stability during quick movements.",
  },
  {
    name: "Gaurav Aggarwal",
    role: "Fast Bowler",
    quote:
      "The cushioning absorbs impact really well when I land after my delivery stride. Great support and excellent traction on turf.",
  },
  {
    name: "Nonika",
    role: "Cricket Academy Coach",
    quote:
      "Our players have been impressed with the comfort and durability. The premium finish and reliable performance make Cric Store an easy recommendation.",
  },
];

const featuredProductIds = ["FW001", "FW002", "FW004", "FW005"];

const featuredProducts = featuredProductIds
  .map((id) => products.find((product) => product.id === id))
  .filter((product): product is (typeof products)[number] => Boolean(product));

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 opacity-65">
          <Image
            src="/products/1.png"
            alt="Cric Store premium cricket shoe collection"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/72 to-ink/15" aria-hidden="true" />
        <div className="relative mx-auto flex min-h-[calc(100vh-73px)] max-w-7xl items-center px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-volt">Cricket & lifestyle essentials</p>
            <h1 className="mt-5 text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">Cric Store</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/78">
              Shop cricket rubber studs, metal-spike cricket shoes, casuals, Oakley sunglasses, and iPhone covers from 15 Pro Max to 17 Pro Max. Choose your product and order on WhatsApp.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/products" className="rounded-full bg-volt px-6 py-3 text-center text-sm font-black text-ink shadow-premium transition hover:-translate-y-0.5">
                Explore Products
              </Link>
              <Link href="#why-cric-store" className="rounded-full border border-white/25 px-6 py-3 text-center text-sm font-black text-white transition hover:bg-white/10">
                Why Cric Store
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.16em] text-graphite/60">Featured</p>
            <h2 className="mt-2 text-3xl font-black text-ink sm:text-4xl">Built for every crease</h2>
          </div>
          <Link href="/products" className="font-black text-ink underline decoration-volt decoration-4 underline-offset-4">
            View all products
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-graphite/60">Categories</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category}
                href="/products"
                className="rounded-lg border border-ink/10 bg-court p-6 shadow-premium transition hover:-translate-y-1 hover:shadow-lift"
              >
                <h2 className="text-xl font-black text-ink">{category}</h2>
                <p className="mt-3 text-sm leading-6 text-graphite">Explore Cric Store products selected for this need.</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="why-cric-store" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.16em] text-graphite/60">Why choose Cric Store</p>
            <h2 className="mt-2 text-3xl font-black text-ink sm:text-4xl">Premium feel without the complicated checkout.</h2>
            <p className="mt-5 text-base leading-7 text-graphite">
              Cric Store brings sports and lifestyle essentials together with clear product details, visible options, and simple WhatsApp ordering.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {["Cricket-specific traction", "Stock shown by size", "Fast product links", "Modern lightweight materials"].map((item) => (
              <div key={item} className="rounded-lg border border-ink/10 bg-white p-6 shadow-premium">
                <div className="mb-5 size-3 rounded-full bg-volt" />
                <h3 className="text-lg font-black text-ink">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="bg-ink py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-black uppercase tracking-[0.16em] text-white/50">Customer reviews</p>
          <h2 className="mt-2 text-3xl font-black sm:text-4xl">Trusted in nets and match days</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {reviews.map((review) => (
              <ReviewCard key={review.name} {...review} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-lg bg-white p-6 shadow-premium md:grid-cols-[1fr_1.2fr] md:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.16em] text-graphite/60">Instagram</p>
            <h2 className="mt-2 text-3xl font-black text-ink">Follow the Cric-Store crease</h2>
            <p className="mt-4 text-base leading-7 text-graphite">Product drops, match-day fits, academy stories, and customer photos.</p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="relative aspect-square overflow-hidden rounded bg-court">
                <Image src={`/products/FW00${item}/1.webp`} alt={`Cric-Store Instagram preview ${item}`} fill sizes="33vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
