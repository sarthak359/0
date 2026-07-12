import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "Terms & Conditions", description: "Terms for using the Cric Store catalogue and ordering via WhatsApp.", alternates: { canonical: "/terms-conditions" } };

export default function TermsConditionsPage() {
  return <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
    <p className="text-sm font-black uppercase tracking-[0.16em] text-graphite/60">Legal</p><h1 className="mt-2 text-4xl font-black tracking-tight text-ink sm:text-5xl">Terms &amp; Conditions</h1>
    <p className="mt-6 text-base leading-7 text-graphite"><strong>Effective date:</strong> July 11, 2026</p>
    <p className="mt-4 text-base leading-7 text-graphite">These terms govern use of <strong>Cric Store</strong> at <strong>{siteConfig.url}</strong>. By using the website, you agree to them.</p>
    <hr className="my-12 border-gray-200" />
    <h2 className="text-2xl font-bold text-ink">1. Catalogue and products</h2><p className="mt-5 text-base leading-7 text-graphite">Cric Store displays cricket rubber studs, metal-spike cricket shoes, casuals, Oakley sunglasses, and iPhone covers for iPhone 15 Pro Max through iPhone 17 Pro Max. Product images, videos, specifications, colour, price, and availability are provided for guidance and may change.</p>
    <h2 className="mt-10 text-2xl font-bold text-ink">2. WhatsApp orders</h2><p className="mt-5 text-base leading-7 text-graphite">Selecting “Order on WhatsApp” opens WhatsApp with a pre-filled product enquiry. An order is not confirmed until Cric Store confirms availability, final price, delivery charges, payment method, and delivery details with you. We do not take payments through this website.</p>
    <h2 className="mt-10 text-2xl font-bold text-ink">3. Your responsibilities</h2><p className="mt-5 text-base leading-7 text-graphite">Please check the selected product, size, model, colour, and delivery details before making payment. Use the website lawfully and do not interfere with its security or copy its content without permission.</p>
    <h2 className="mt-10 text-2xl font-bold text-ink">4. Changes and contact</h2><p className="mt-5 text-base leading-7 text-graphite">We may update these terms or the catalogue at any time. For questions about an order or these terms, contact us through the website&apos;s WhatsApp ordering option.</p>
  </section>;
}
