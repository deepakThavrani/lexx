import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products, blogPosts, brands } from "@/lib/data";
import { ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative h-[520px] overflow-hidden">
        <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1600" alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative max-w-[1400px] mx-auto px-4 lg:px-8 h-full flex items-center">
          <div className="max-w-xl text-white">
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight">Lexxus.</h1>
            <p className="mt-4 text-lg leading-relaxed">
              Premium digital products designed with uncompromising craftsmanship and refined, inspired detail.
            </p>
            <Link href="/models" className="inline-flex items-center gap-2 mt-8 bg-white text-black px-6 py-3 rounded-full font-medium text-sm">
              EXPLORE MORE <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* New Models */}
      <Section title="New Models" href="/models">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.slice(0, 4).map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </Section>

      {/* New Scenes */}
      <Section title="New Scenes" href="/scenes">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.slice(4, 8).map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      </Section>

      {/* Brands strip */}
      <section className="max-w-[1400px] mx-auto px-4 lg:px-8 mt-20">
        <h2 className="text-2xl font-semibold text-center mb-8">Featured Brands</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {brands.map((b) => (
            <Link key={b} href={`/brands/${b}`} className="px-6 py-3 border border-neutral-300 rounded-full text-sm hover:bg-black hover:text-white transition">
              {b}
            </Link>
          ))}
        </div>
      </section>

      {/* Blog */}
      <Section title="Latest Blog Posts" href="/blog">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {blogPosts.slice(0, 4).map((b) => (
            <Link key={b.slug} href={`/blog/${b.slug}`} className="card block">
              <div className="aspect-[4/3] bg-neutral-100">
                <img src={b.image} alt={b.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-4">
                <div className="text-[10px] font-bold tracking-wider text-neutral-500">LEXXUS BLOG</div>
                <h3 className="font-semibold text-sm mt-2 line-clamp-2">{b.title}</h3>
                <button className="mt-4 border border-neutral-300 rounded-full px-4 py-1.5 text-xs">See More</button>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}

function Section({ title, href, children }: { title: string; href: string; children: React.ReactNode }) {
  return (
    <section className="max-w-[1400px] mx-auto px-4 lg:px-8 mt-20">
      <div className="flex items-end justify-between mb-8">
        <h2 className="text-2xl md:text-3xl font-semibold">{title}</h2>
        <Link href={href} className="text-sm text-neutral-600 hover:text-black">View all →</Link>
      </div>
      {children}
    </section>
  );
}
