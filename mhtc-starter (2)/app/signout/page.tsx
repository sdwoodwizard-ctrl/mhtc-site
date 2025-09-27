'use client';
export default function SignOutPage() {
  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-2xl font-semibold">Sign out</h1>
      <form action="/api/logout" method="post" className="mt-6">
        <button className="rounded-md border px-4 py-2">Sign out</button>
      </form>
    </section>
  );
}
