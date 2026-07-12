import Link from "next/link";
import Image from "next/image";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-court/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8" aria-label="Main">
        <Link href="/" className="flex items-center gap-3" aria-label="Cric Store home">
          <Image src="/logo/logo.png" alt="Cric Store logo" width={44} height={44} className="size-11 rounded-md object-contain" priority />
          <span className="text-xl font-black tracking-[0.08em] text-ink">Cric Store</span>
        </Link>
        <div className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-semibold text-graphite transition hover:text-ink">
              {link.label}
            </Link>
          ))}
        </div>
        <Link
          href="/products"
          className="rounded-full bg-ink px-4 py-2 text-sm font-bold text-white shadow-premium transition hover:-translate-y-0.5 hover:bg-graphite"
        >
          Browse Store
        </Link>
      </nav>
    </header>
  );
}
