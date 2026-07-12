import { ImageResponse } from "next/og";
/* eslint-disable @next/next/no-img-element */
import { formatPrice, getProductBySlugOrId, getProductImageVariants, products } from "@/data/products";
import { siteConfig } from "@/lib/site";

export const runtime = "edge";
export const alt = "Cric Store product";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

type ProductOpenGraphImageProps = {
  params: Promise<{ slug: string }>;
};

export default async function Image({ params }: ProductOpenGraphImageProps) {
  const { slug } = await params;
  const product = getProductBySlugOrId(slug) ?? products[0];
  const logoUrl = new URL("/logo/logo.png", siteConfig.url).toString();
  const imageVariants = getProductImageVariants(product, 0);
  const imagePath = imageVariants.find((image) => image.endsWith(".JPG")) ?? imageVariants[0];
  const imageUrl = new URL(imagePath, siteConfig.url).toString();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#101014",
          color: "#ffffff",
          fontFamily: "Arial",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <img
          src={imageUrl}
          alt={product.name}
          width="1200"
          height="630"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(90deg, rgba(16,16,20,0.88) 0%, rgba(16,16,20,0.58) 44%, rgba(16,16,20,0.1) 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            padding: 72,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <img src={logoUrl} alt="Cric Store logo" width="76" height="76" style={{ borderRadius: 18 }} />
            <div style={{ fontSize: 26, fontWeight: 900, letterSpacing: 6 }}>Cric Store</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 720 }}>
            <div style={{ fontSize: 78, lineHeight: 0.95, fontWeight: 900 }}>{product.name}</div>
            <div style={{ marginTop: 18, fontSize: 28, fontWeight: 800, color: "rgba(255,255,255,0.82)" }}>{product.subtitle}</div>
            <div style={{ marginTop: 28, fontSize: 46, fontWeight: 900, color: "#b8ff2c" }}>{formatPrice(product.price)}</div>
            <div style={{ marginTop: 18, fontSize: 30, color: "rgba(255,255,255,0.82)" }}>Premium Cricket Shoes</div>
          </div>
          <div style={{ display: "flex", gap: 14 }}>
            {product.badges.slice(0, 2).map((badge) => (
              <div
                key={badge}
                style={{
                  display: "flex",
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.88)",
                  color: "#101014",
                  padding: "10px 18px",
                  fontSize: 20,
                  fontWeight: 800,
                }}
              >
                {badge}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
