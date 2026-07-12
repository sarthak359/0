import type { Metadata } from "next";
import Link from "next/link";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Common questions about Cric Store products, sizing, WhatsApp ordering, and bulk enquiries.",
  alternates: {
    canonical: "/faq",
  },
};

export default function FaqPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-black uppercase tracking-[0.16em] text-graphite/60">FAQ</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight text-ink sm:text-5xl">Frequently asked questions</h1>
        <p className="mt-4 text-base leading-7 text-graphite">
          The most common questions we hear about cricket shoes, product links, sizing, and bulk orders.
        </p>
      </div>

      <div className="mt-10 grid gap-4">
        {faqs.map((faq) => (
          <details key={faq.question} className="rounded-3xl border border-ink/10 bg-white p-6 shadow-premium">
            <summary className="cursor-pointer list-none text-lg font-black text-ink">{faq.question}</summary>
            <p className="mt-4 max-w-3xl text-base leading-7 text-graphite">{faq.answer}</p>
          </details>
        ))}
      </div>

      <div className="mt-10 rounded-3xl bg-ink p-6 text-white shadow-premium sm:p-8">
        <p className="text-sm font-black uppercase tracking-[0.16em] text-white/55">Need more help?</p>
        <h2 className="mt-2 text-2xl font-black sm:text-3xl">Reach out to the Cric Store team for product or bulk order support.</h2>
        <Link href="/contact" className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-volt px-6 text-sm font-black text-ink transition hover:-translate-y-0.5">
          Contact us
        </Link>
      </div>
    </section>
  );
}
