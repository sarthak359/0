import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { faqPreview } from "@/data/faqs";
import { whatsappNumber } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Cric Store for product questions, sizing help, bulk order enquiries, and WhatsApp support.",
  alternates: {
    canonical: "/contact",
  },
};

const quickFaqs = faqPreview.slice(0, 4);

export default function ContactPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(184,255,44,0.24),transparent_34%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_28%)]" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-volt">Contact</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">Contact Us</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/78">
            Ask about cricket rubber studs, metal spikes, casuals, Oakley sunglasses, iPhone covers, sizing, or bulk orders.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-4 py-16 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div className="grid gap-6">
          <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-premium">
            <p className="text-sm font-black uppercase tracking-[0.16em] text-graphite/60">Contact information</p>
            <div className="mt-5 grid gap-4 text-base text-graphite">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-ink/50">Business Email</p>
                <a className="mt-1 block font-semibold text-ink transition hover:text-graphite" href={`https://wa.me/${whatsappNumber}`} target="_blank" rel="noreferrer">
                  WhatsApp Cric Store
                </a>
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-ink/50">Phone Number</p>
                <a className="mt-1 block font-semibold text-ink transition hover:text-graphite" href={`tel:+${whatsappNumber}`}>
                  +{whatsappNumber}
                </a>
              </div>
              <div>
                <p className="text-xs font-black uppercase tracking-[0.16em] text-ink/50">Business Hours</p>
                <p className="mt-1 font-semibold text-ink">Available all day, every day.</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-premium">
            <p className="text-sm font-black uppercase tracking-[0.16em] text-graphite/60">Bulk orders & business enquiries</p>
            <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold text-ink">
              {[
                "Schools",
                "Cricket Academies",
                "Retailers",
                "Dealers",
                "Teams",
              ].map((item) => (
                <span key={item} className="rounded-full border border-ink/10 bg-court px-4 py-2">
                  {item}
                </span>
              ))}
            </div>
            <p className="mt-5 text-sm leading-6 text-graphite">We can supply bulk order.</p>
          </div>

          <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-premium">
            <p className="text-sm font-black uppercase tracking-[0.16em] text-graphite/60">Order on WhatsApp</p>
            <p className="mt-4 text-base leading-7 text-graphite">
              Select any product to send its details directly to Cric Store on WhatsApp and confirm your order.
            </p>
            <Link
              href="/products"
              className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-volt px-6 text-sm font-black text-ink shadow-premium transition hover:-translate-y-0.5"
            >
              Browse products
            </Link>
          </div>

          <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-premium">
            <p className="text-sm font-black uppercase tracking-[0.16em] text-graphite/60">Social media</p>
            <div className="mt-5 grid gap-3 text-sm font-semibold text-ink">
              <a href="https://www.instagram.com/thecricstore.official/" target="_blank" rel="noreferrer" className="transition hover:text-graphite">
                Instagram
              </a>
              <a href="https://www.facebook.com/profile.php?id=61590486636265" target="_blank" rel="noreferrer" className="transition hover:text-graphite">
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="grid gap-6">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.16em] text-graphite/60">Send a message</p>
            <h2 className="mt-2 text-3xl font-black text-ink sm:text-4xl">Reach the Cric Store team</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-graphite">
              Fill out the form and it will open WhatsApp with your message ready to send to Cric Store.
            </p>
          </div>

          <ContactForm />

          <div className="grid gap-4 rounded-3xl border border-ink/10 bg-white p-6 shadow-premium sm:grid-cols-2">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.16em] text-graphite/60">Response time</p>
              <p className="mt-3 text-base font-semibold text-ink">WhatsApp: Usually within 12 hours</p>
              <p className="mt-2 text-base font-semibold text-ink">Business Hours: all day | all time</p>
            </div>
            <div>
              <p className="text-sm font-black uppercase tracking-[0.16em] text-graphite/60">Footer CTA</p>
              <p className="mt-3 text-base leading-7 text-graphite">Still have questions? Reach out to our team - we&apos;re happy to help.</p>
            </div>
          </div>

          <div className="rounded-3xl bg-ink p-6 text-white shadow-premium sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.16em] text-white/55">Frequently Asked Questions Preview</p>
                <h2 className="mt-2 text-3xl font-black sm:text-4xl">Common questions</h2>
              </div>
              <Link href="/faq" className="font-black text-volt underline decoration-4 underline-offset-4">
                View full FAQ page
              </Link>
            </div>
            <div className="mt-8 grid gap-4">
              {quickFaqs.map((faq) => (
                <details key={faq.question} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  <summary className="cursor-pointer list-none text-base font-black text-white">{faq.question}</summary>
                  <p className="mt-3 text-sm leading-6 text-white/75">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
