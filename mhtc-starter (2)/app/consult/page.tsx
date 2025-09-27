import { CONSULT_URL, HEALTHIE_EMBED_URL } from "@/lib/config";

export const metadata = { title: "Consult — MHTC" };

export default function ConsultPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-3xl font-semibold text-mhtc-deep">Schedule your consult</h1>
      <p className="mt-2 text-gray-600">Pick a time that works for you. For privacy, scheduling happens in our secure portal.</p>
      <div className="mt-6 rounded-xl border border-mhtc-sand/60 p-6 bg-mhtc-sand/20">
        {HEALTHIE_EMBED_URL ? (
          <iframe src={HEALTHIE_EMBED_URL} title="Schedule Consult" className="w-full h-[70vh] rounded-lg" allow="clipboard-write; fullscreen;" referrerPolicy="no-referrer" />
        ) : (
          <a href={CONSULT_URL} className="inline-flex items-center rounded-full bg-mhtc-deep text-white px-6 py-3 text-sm font-semibold hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-mhtc-foam/60">
            Open scheduling
          </a>
        )}
      </div>
      <p className="mt-4 text-xs text-gray-500">Do not include protected health information (PHI) on this page. You’ll enter health details only inside the patient portal.</p>
    </section>
  );
}
