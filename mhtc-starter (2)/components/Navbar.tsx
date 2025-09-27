'use client';
import Link from "next/link";
import { SITE_NAME, CONSULT_URL } from "@/lib/config";
import { usePathname } from "next/navigation";
import clsx from "clsx";

export default function Navbar() {
  const pathname = usePathname();
  const link = (href: string, label: string) => (
    <Link
      href={href}
      className={clsx(
        "px-3 py-2 rounded-md text-sm font-medium hover:bg-mhtc-sand/50",
        pathname === href && "underline underline-offset-4"
      )}
    >
      {label}
    </Link>
  );
  return (
    <header className="w-full border-b bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight text-lg md:text-xl">
          <span className="inline-block rounded-lg bg-mhtc-deep text-white px-2 py-1 mr-2 text-xs">MHTC</span>
          {SITE_NAME}
        </Link>
        <nav className="flex items-center gap-1">
          {link("/", "Home")}
          {link("/about", "About")}
          {link("/faq", "FAQ")}
          {link("/blog", "Blog")}
          {link("/patient", "Patient")}
          {link("/consult", "Consult")}
          <a href={CONSULT_URL} className="ml-2 rounded-full border border-mhtc-deep px-4 py-2 text-sm font-medium bg-white hover:bg-mhtc-deep hover:text-white transition">
            Book now
          </a>
        </nav>
      </div>
    </header>
  );
}
