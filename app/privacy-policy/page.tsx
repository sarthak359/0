import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy", description: "How Cric Store handles information shared through the website and WhatsApp.", alternates: { canonical: "/privacy-policy" } };

export default function PrivacyPolicyPage() {
  return <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
    <p className="text-sm font-black uppercase tracking-[0.16em] text-graphite/60">Legal</p><h1 className="mt-2 text-4xl font-black tracking-tight text-ink sm:text-5xl">Privacy Policy</h1>
    <p className="mt-6 text-base leading-7 text-graphite"><strong>Effective date:</strong> July 11, 2026</p>
    <p className="mt-4 text-base leading-7 text-graphite">This policy explains how Cric Store handles information when you use <strong>{siteConfig.url}</strong>.</p>
    <hr className="my-12 border-gray-200" />
    <h2 className="text-2xl font-bold text-ink">1. Information you choose to share</h2><p className="mt-5 text-base leading-7 text-graphite">You can browse the catalogue without an account. When you use an order or contact button, WhatsApp opens with product details. Any name, phone number, address, size preference, or other message you provide is shared directly with Cric Store through WhatsApp and is used to answer your enquiry, arrange an order, delivery, or customer support.</p>
    <h2 className="mt-10 text-2xl font-bold text-ink">2. Payments and third parties</h2><p className="mt-5 text-base leading-7 text-graphite">This website does not collect payment-card, UPI, or bank details. WhatsApp is a third-party service; its handling of your information is governed by its own privacy terms. Website analytics may collect limited, aggregated technical information such as pages visited, device type, and performance data to improve the site.</p>
    <h2 className="mt-10 text-2xl font-bold text-ink">3. Your choices</h2><p className="mt-5 text-base leading-7 text-graphite">Do not send sensitive financial information through the website. You can ask us to correct or delete order-enquiry information by messaging Cric Store on WhatsApp. This policy may be updated as our services change.</p>
  </section>;
}
