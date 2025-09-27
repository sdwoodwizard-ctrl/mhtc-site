export const metadata = { title: "Terms of Service — MHTC" };

export default function TermsPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 prose">
      <p className="mb-4"><a href="/" className="text-sm text-mhtc-deep hover:underline">← Home</a></p>
      <h1 className="!text-mhtc-deep">Terms of Service</h1>
      <p><strong>Entity:</strong> MHTC LLC. Independent medical group: MHTC PC. Mailing address: 7040 Avenida Encinas, Suite 104, Carlsbad, CA 92011.</p>
      <h2>Acceptance of Terms</h2>
      <p>By creating an account, booking a consult, or using this site, you agree to these Terms.</p>
      <h2>Services</h2>
      <p>We provide men’s health and TRT services. Pharmacy partners may include Belmar Pharmacy and Strive Pharmacy.</p>
      <h2>Telehealth</h2>
      <p>Telehealth availability varies by state. You may be required to verify identity and meet clinical criteria.</p>
      <h2>Payments & Billing</h2>
      <p>By checking out, you authorize recurring charges where applicable. You agree to our policies presented at checkout.</p>
      <h2>Privacy</h2>
      <p>Our <a href="/legal/privacy">Privacy Policy</a> describes how we handle information. PHI is processed only on HIPAA-capable systems subject to a BAA.</p>
      <h2>Disclaimers</h2>
      <p>Not a substitute for in-person medical care. In emergencies, call 911.</p>
      <h2>Contact</h2>
      <p>Questions? Email support@mhtclinic.com.</p>
    </section>
  );
}
