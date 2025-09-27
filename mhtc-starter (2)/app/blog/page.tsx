import Link from "next/link";
import { posts } from "./_posts";

export default function BlogPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-3xl font-semibold text-mhtc-deep">Articles</h1>
      <ul className="mt-6 divide-y">
        {posts.map(p => (
          <li key={p.slug} className="py-4">
            <Link href={`/blog/${p.slug}`} className="block hover:underline">
              <div className="font-medium">{p.title}</div>
              <div className="text-sm text-gray-600">{p.summary}</div>
              <div className="text-xs text-gray-500 mt-1">{new Date(p.date).toLocaleDateString()}</div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
