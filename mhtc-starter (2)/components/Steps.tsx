
export default function Steps() {
  const steps = [
    { title: "Consult", body: "Meet with a clinician to discuss goals and history." },
    { title: "Labs", body: "Comprehensive biomarkers to guide your plan." },
    { title: "Plan", body: "Personalized protocol + lifestyle guidance." },
    { title: "Follow‑ups", body: "Concierge check‑ins to keep you dialed." }
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="text-3xl font-semibold text-mhtc-deep">What to expect</h2>
      <ol className="mt-6 grid md:grid-cols-4 gap-4">
        {steps.map((s, i) => (
          <li key={s.title} className="rounded-xl border p-4 bg-white/70">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-mhtc-deep text-white text-sm font-semibold">{i+1}</span>
            <div className="mt-3 font-medium">{s.title}</div>
            <div className="text-sm text-gray-700 mt-1">{s.body}</div>
          </li>
        ))}
      </ol>
    </section>
  );
}
