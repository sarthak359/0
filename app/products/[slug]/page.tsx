import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetails } from "@/components/ProductDetails";
import { ProductLinkButton } from "@/components/ProductLinkButton";
import { ProductGallery } from "@/components/ProductGallery";
import { RelatedProducts } from "@/components/RelatedProducts";
import { formatPrice, getProductBySlugOrId, getProductMedia, getProductPath, products } from "@/data/products";
import { siteConfig } from "@/lib/site";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.id.toLowerCase() }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlugOrId(slug);

  if (!product) {
    return { title: "Product not found" };
  }

  const url = getProductPath(product);
  const image = `${url}/opengraph-image`;

  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: url },
    openGraph: {
      title: product.name,
      description: `${formatPrice(product.price)} | Premium Cricket Shoes`,
      url,
      images: [{ url: image, width: 1200, height: 630, alt: `${product.name} cricket shoe` }],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: `${formatPrice(product.price)} | Premium Cricket Shoes`,
      images: [image],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlugOrId(slug);

  if (!product) notFound();

  const media = getProductMedia(product);
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    brand: product.brand,
    sku: product.id,
    image: media.filter((item) => item.type === "image").map((item) => `${siteConfig.url}${item.src}`),
    description: product.longDescription,
    material: product.material,
    ...(product.video
      ? {
          video: {
            "@type": "VideoObject",
            name: `${product.name} product video`,
            description: product.shortDescription,
            contentUrl: `${siteConfig.url}${product.video}`,
            thumbnailUrl: media.find((item) => item.type === "image") ? `${siteConfig.url}${media.find((item) => item.type === "image")?.src}` : undefined,
          },
        }
      : {}),
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.price,
      availability: Object.values(product.stock).some(Boolean) ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${siteConfig.url}${getProductPath(product)}`,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }} />
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <ProductGallery product={product} />
        <ProductDetails product={product} />
      </section>
      <div className="sticky bottom-0 z-40 border-t border-ink/10 bg-court/95 p-3 backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div>
            <p className="text-sm font-black text-ink">{product.name}</p>
            <p className="text-xs font-semibold text-graphite">{product.subtitle}</p>
            <p className="text-sm font-bold text-graphite">{formatPrice(product.price)}</p>
          </div>
          <ProductLinkButton product={product} sticky />
        </div>
      </div>
      <RelatedProducts product={product} />
    </>
  );
}
