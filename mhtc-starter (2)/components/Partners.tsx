
export default function Partners() {
  const logos = [
    { alt: "Gym Partner 1", src: "https://dummyimage.com/140x40/0a2540/ffffff&text=GYM+ONE" },
    { alt: "Gym Partner 2", src: "https://dummyimage.com/140x40/0a2540/ffffff&text=GYM+TWO" },
    { alt: "Gym Partner 3", src: "https://dummyimage.com/140x40/0a2540/ffffff&text=GYM+THREE" }
  ];
  return (
    <section className="mx-auto max-w-6xl px-4 py-10">
      <div className="rounded-2xl border p-6 bg-white/70">
        <div className="text-sm text-gray-600">Trusted by athletes and local gyms</div>
        <div className="mt-4 flex flex-wrap items-center gap-8">
          {logos.map(l => (<img key={l.alt} alt={l.alt} src={l.src} className="h-8 w-auto opacity-80" />))}
        </div>
      </div>
    </section>
  );
}
