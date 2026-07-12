function resolveSiteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return "https://cricstore.com";
}

export const siteConfig = {
  name: "Cric Store",
  description:
    "Cric Store offers cricket rubber studs, metal-spike cricket shoes, casual footwear, Oakley sunglasses, and iPhone covers for iPhone 15 Pro Max through iPhone 17 Pro Max.",
  url: resolveSiteUrl(),
};

export const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

export function getWhatsAppOrderUrl({
  id,
  name,
  price,
  size,
  colors,
  productUrl,
}: {
  id: string;
  name: string;
  price: number;
  size?: number;
  colors: string[];
  productUrl: string;
}) {
  const message = [
    "Hello Cric Store, I would like to order this product:",
    "",
    `Product: ${name}`,
    `Product ID: ${id}`,
    `Price: ₹${price}`,
    `Size: ${size ? `UK ${size}` : "Please confirm availability"}`,
    `Colour: ${colors.join(" / ")}`,
    `Product page: ${productUrl}`,
    "",
    "Please confirm availability, final price, delivery details, and payment options.",
  ].join("\n");

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
