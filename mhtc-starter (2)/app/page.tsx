import CTAButton from "@/components/CTAButton";
import Steps from "@/components/Steps";
import Partners from "@/components/Partners";
import Testimonials from "@/components/Testimonials";
import { CONSULT_URL } from "@/lib/config";

export default function HomePage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 relative">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h1 className="text-4xl md:text-6xl font-semibold leading-tight">
            Outlive your limits.
          </h1>
          <p className="mt-5 text-gray-700 text-lg">
            Lab-guided TRT and men’s longevity care—so you can keep doing what you love: early surf, late rounds, longer trails, heavier lifts.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CTAButton href={CONSULT_URL}>Book a consult</CTAButton>
            <CTAButton href="/patient">Patient portal</CTAButton>
          </div>
          <div className="mt-10 grid sm:grid-cols-3 gap-4 text-sm text-gray-700">
            <div className="rounded-xl border p-4">Board-supervised care</div>
            <div className="rounded-xl border p-4">Lab-driven protocols</div>
            <div className="rounded-xl border p-4">Private & convenient</div>
          </div>
        </div>
        
        <div className="rounded-2xl border p-0 overflow-hidden bg-white/80">
          <img
            alt="MHTC lifestyle"
            src="https://mhtclinic.com/cdn/shop/files/2024-09-27.jpg?v=1729975092&width=1200"
            className="w-full h-full object-cover aspect-video"
            loading="eager"
          />
        </div>

          <div className="aspect-video rounded-xl bg-gray-100 flex items-center justify-center text-gray-500">
            Hero image/video
          </div>
        </div>
      </div>
      {/* subtle beach gradient */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 opacity-60 bg-gradient-to-b from-white via-mhtc-sand/30 to-white" />
        <div className="absolute -top-20 right-0 w-64 h-64 rounded-full blur-3xl opacity-30" style={{background:'radial-gradient(closest-side, #5EEAD4, transparent)'}} />
        <div className="absolute -bottom-16 left-0 w-72 h-72 rounded-full blur-3xl opacity-30" style={{background:'radial-gradient(closest-side, #F5C26B, transparent)'}} />
      </div>
    </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="rounded-2xl overflow-hidden">
            <img
              alt="Founder training"
              src="https://mhtclinic.com/cdn/shop/files/IMG_0273.jpg?v=1729533240&width=1200"
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="text-3xl font-semibold text-mhtc-deep">Led by athletes. Built for longevity.</h2>
            <p className="mt-4 text-gray-700">
              MHTC was founded in San Diego with a simple idea: extend <em>healthspan</em>—so you can
              surf longer, lift heavier, run farther, and stay sharp for the moments that matter.
            </p>
            <ul className="mt-6 grid sm:grid-cols-2 gap-3 text-sm">
              <li className="rounded-xl border p-4">Lab-guided protocols</li>
              <li className="rounded-xl border p-4">One-on-one follow-ups</li>
              <li className="rounded-xl border p-4">Concierge messaging</li>
              <li className="rounded-xl border p-4">Lifestyle-first guidance</li>
            </ul>
          </div>
        </div>
      </section>
      <Partners />
      <Steps />
      <Testimonials />
  );
}
