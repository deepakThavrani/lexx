import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/data";

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((b) => b.slug === params.slug);
  if (!post) return notFound();

  return (
    <article className="max-w-[800px] mx-auto px-4 py-12">
      <div className="text-xs font-bold tracking-wider text-neutral-500">LEXXUS BLOG</div>
      <h1 className="text-4xl font-semibold mt-3">{post.title}</h1>
      <div className="text-sm text-neutral-500 mt-3">{post.date}</div>
      <div className="aspect-[16/9] bg-neutral-100 mt-8 overflow-hidden">
        <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
      </div>
      <div className="prose mt-10 text-neutral-700 leading-relaxed">
        <p>{post.excerpt}</p>
        <p>
          Lexxus brings together the best premium digital products and the designers who craft them.
          In this post we explore the story behind the work and why it matters for today's creators.
        </p>
        <p>
          From raw material selection to final rendering, every step reflects a commitment to
          craftsmanship — the same values that define every asset in the Lexxus marketplace.
        </p>
      </div>
    </article>
  );
}
