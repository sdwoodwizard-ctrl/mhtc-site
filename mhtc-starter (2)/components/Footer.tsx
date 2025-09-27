import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t py-12 mt-16 bg-white">
      <div className="mx-auto max-w-6xl px-4 text-sm text-gray-600 grid md:grid-cols-3 gap-8">
        <div>
          <p className="font-medium">MHTC LLC</p>
          <p>7040 Avenida Encinas, Suite 104, Carlsbad, CA 92011</p>
          <p className="mt-2">© {new Date().getFullYear()} MHTC LLC. All rights reserved.</p>
        </div>
        <div>
          <p className="font-medium">Legal</p>
          <ul className="mt-2 space-y-1">
            <li><Link href="/legal/privacy" className="hover:underline">Privacy Policy</Link></li>
            <li><Link href="/legal/terms" className="hover:underline">Terms of Service</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-medium">Care disclaimer</p>
          <p className="mt-2">This site is for informational purposes only and is not a substitute for professional medical advice. If this site collects or transmits PHI, access is limited to authorized users. In emergencies call 911.</p>
        </div>
      </div>
    </footer>
  );
}
