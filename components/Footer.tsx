import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <Image src="/logo/logo.png" alt="Cric Store logo" width={44} height={44} className="size-11 rounded-md object-contain" />
            <span className="text-xl font-black tracking-[0.08em]">Cric Store</span>
          </div>
          <p className="max-w-md text-sm leading-6 text-white/70">
            Cricket rubber studs, metal-spike cricket shoes, casuals, Oakley sunglasses, and iPhone covers from 15 Pro Max to 17 Pro Max.
          </p>
          <p className="mt-5 max-w-md text-sm leading-6 text-white/70">Still have questions? Message our team on WhatsApp—we&apos;re happy to help.</p>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-white/60">About</h2>
          <div className="grid gap-3 text-sm"><Link href="/#why-cric-store" className="text-white/80 hover:text-volt">About</Link><Link href="/contact" className="text-white/80 hover:text-volt">Contact</Link><Link href="/faq" className="text-white/80 hover:text-volt">FAQ</Link></div>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-white/60">Products</h2>
          <div className="grid gap-3 text-sm"><Link href="/products" className="text-white/80 hover:text-volt">Products</Link><Link href="/products" className="text-white/80 hover:text-volt">Order on WhatsApp</Link></div>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-bold uppercase tracking-[0.16em] text-white/60">Policies</h2>
          <div className="grid gap-3 text-sm"><Link href="/privacy-policy" className="text-white/80 hover:text-volt">Privacy Policy</Link><Link href="/terms-conditions" className="text-white/80 hover:text-volt">Terms &amp; Conditions</Link></div>
        </div>
      </div>
    </footer>
  );
}
