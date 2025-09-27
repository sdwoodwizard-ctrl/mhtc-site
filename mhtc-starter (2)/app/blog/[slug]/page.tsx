import dynamic from "next/dynamic";

type Params = { params: { slug: string } };

export async function generateStaticParams() {
  return [{ slug: "first-look" }];
}

export default function BlogPostPage({ params }: Params) {
  const { slug } = params;
  const Post = dynamic(() => import(`../posts/${slug}.mdx`));
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 prose">
      <Post />
    </section>
  );
}
