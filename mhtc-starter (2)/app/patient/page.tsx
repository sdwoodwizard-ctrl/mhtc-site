import HealthieEmbed from "@/components/HealthieEmbed";

export default function PatientPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-3xl font-semibold text-mhtc-deep">Patient Portal</h1>
      <p className="mt-2 text-gray-600">Access scheduling, intake forms, messaging, and documents.</p>
      <div className="mt-6">
        <HealthieEmbed />
      </div>
    </section>
  );
}
