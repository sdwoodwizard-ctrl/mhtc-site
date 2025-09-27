export const metadata = { title: "Privacy Policy — MHTC" };

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 prose">
      <p className="mb-4"><a href="/" className="text-sm text-mhtc-deep hover:underline">← Home</a></p>
      <h1 className="!text-mhtc-deep">Privacy Policy</h1>
      <p><strong>Effective date:</strong> 2025-09-26</p>
      <p>This policy explains how MHTC LLC (“MHTC”) collects, uses, and protects information. For protected health information (PHI), we comply with HIPAA where applicable and execute Business Associate Agreements (BAAs) with vendors that handle PHI.</p>
      <h2>Information We Collect</h2>
      <ul>
        <li><strong>Marketing info</strong> (name, email, phone) — collected on public pages (no PHI).</li>
        <li><strong>PHI</strong> — collected only within our patient systems (e.g., Healthie) behind authentication.</li>
        <li><strong>Analytics</strong> — we avoid sending PHI and use privacy-respecting configurations.</li>
      </ul>
      <h2>How We Use Information</h2>
      <ul>
        <li>Provide services, schedule consults, and manage your account.</li>
        <li>Communicate about care and operations (with consent where required).</li>
        <li>Maintain security and comply with legal obligations.</li>
      </ul>
      <h2>Sharing</h2>
      <p>We share information with service providers and partner pharmacies (e.g., Belmar, Strive) as needed to provide care and only under appropriate agreements.</p>
      <h2>Data Security</h2>
      <p>We use encryption in transit and at rest, access controls, logging, and vendor BAAs for PHI pathways.</p>
      <h2>Your Choices</h2>
      <p>You may request access, corrections, or deletion as permitted by law. Contact <a href="mailto:privacy@mhtclinic.com">privacy@mhtclinic.com</a>.</p>
      <h2>Contact</h2>
      <p>privacy@mhtclinic.com • 7040 Avenida Encinas, Suite 104, Carlsbad, CA 92011</p>
    </section>
  );
}
