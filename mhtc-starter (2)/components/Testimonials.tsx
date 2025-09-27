import Image from "next/image";
export default function Testimonials() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="text-3xl font-semibold text-mhtc-deep">Stronger. Sharper. More you.</h2>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        <div className="rounded-xl border p-4">
          <img alt="Connor" src="https://mhtclinic.com/cdn/shop/files/connor-opt-v1.jpg?v=1741244641&width=800" className="rounded-lg object-cover w-full h-64"/>
          <p className="mt-3 text-sm text-gray-700">“Best shape I’ve been in and it’s not even close.” — Connor</p>
        </div>
        <div className="rounded-xl border p-4">
          <img alt="James" src="https://mhtclinic.com/cdn/shop/files/james-N.jpg?v=1741244641&width=800" className="rounded-lg object-cover w-full h-64"/>
          <p className="mt-3 text-sm text-gray-700">“More present with my kids. Golf has more power too.” — James</p>
        </div>
        <div className="rounded-xl border p-4">
          <img alt="Andre co-founder" src="https://mhtclinic.com/cdn/shop/files/2024-09-27.jpg?v=1729975092&width=800" className="rounded-lg object-cover w-full h-64"/>
          <p className="mt-3 text-sm text-gray-700">“Strength, energy, focus—built on systems.” — Andre, Co‑founder</p>
        </div>
      </div>
    </section>
  );
}
