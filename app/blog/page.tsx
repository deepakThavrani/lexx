import Link from "next/link";
import { blogPosts } from "@/lib/data";

export default function BlogPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10">
      <h1 className="text-3xl font-semibold mb-8">Lexxus Blog</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((b) => (
          <Link key={b.slug} href={`/blog/${b.slug}`} className="card block">
            <div className="aspect-[4/3] bg-neutral-100">
              <img src={b.image} alt={b.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-5">
              <div className="text-[10px] font-bold tracking-wider text-neutral-500">LEXXUS BLOG</div>
              <h3 className="font-semibold mt-2">{b.title}</h3>
              <p className="text-sm text-neutral-600 mt-2 line-clamp-2">{b.excerpt}</p>
              <div className="text-xs text-neutral-400 mt-4">{b.date}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
