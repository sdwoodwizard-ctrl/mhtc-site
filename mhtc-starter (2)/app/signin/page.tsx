'use client';
import { useSearchParams } from "next/navigation";

export default function SignInPage() {
  const params = useSearchParams();
  const next = params.get("next") || "/patient";
  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-2xl font-semibold">Sign in</h1>
      <p className="text-sm text-gray-600 mt-2">Demo sign-in sets a cookie. Replace with Auth0/Clerk in production.</p>
      <form action={`/api/login?next=${encodeURIComponent(next)}`} method="post" className="mt-6 space-y-3">
        <input name="email" type="email" required placeholder="you@example.com" className="w-full border rounded-md px-3 py-2"/>
        <button className="rounded-md bg-mhtc-deep text-white px-4 py-2">Continue</button>
      </form>
    </section>
  );
}
