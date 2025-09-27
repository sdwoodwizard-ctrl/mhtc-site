import Link from "next/link";

export default function CTAButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-full bg-mhtc-deep text-white px-6 py-3 text-sm font-semibold hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-mhtc-foam/60"
    >
      {children}
    </Link>
  );
}
