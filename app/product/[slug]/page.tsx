import { notFound } from "next/navigation";
import { products } from "@/lib/data";
import { formatPrice } from "@/lib/currency";
import ProductCard from "@/components/ProductCard";
import BuyBox from "./BuyBox";
import { Heart, Share2, Flag } from "lucide-react";
import Link from "next/link";

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = products.find((x) => x.slug === params.slug);
  if (!p) return notFound();
  let related = products.filter((x) => x.brand === p.brand && x.id !== p.id).slice(0, 4);
  if (related.length < 4) {
    const fillers = products.filter((x) => x.id !== p.id && !related.includes(x)).slice(0, 4 - related.length);
    related = [...related, ...fillers];
  }
  const youMayLike = products.filter((x) => x.id !== p.id).slice(0, 4).reverse();

  return (
    <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-8">
      <div className="text-xs text-neutral-500 mb-6">
        lexxus.com / 3D Models / {p.category} / {p.name}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-10">
        <div>
          <div className="aspect-[4/3] bg-neutral-100 overflow-hidden">
            <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-3 mt-4">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="aspect-square bg-neutral-100 rounded-lg overflow-hidden border-2 border-transparent hover:border-black cursor-pointer">
                <img src={p.images[i % p.images.length]} alt="" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>

          <div className="mt-10">
            <h1 className="text-2xl font-semibold">3D Model — {p.name}</h1>
            <table className="mt-6 text-sm">
              <tbody>
                <Row k="Category" v={p.category} />
                {p.material && <Row k="Material" v={p.material} />}
                {p.style && <Row k="Style" v={p.style} />}
                {p.color && <Row k="Color" v={p.color} />}
                <Row k="Brand" v={p.brand} />
                <Row k="File size" v={`${p.fileSizeMb} Mb`} />
              </tbody>
            </table>
            <p className="text-sm text-neutral-700 leading-relaxed mt-6 max-w-2xl">{p.description}</p>
            {p.dimensions && (
              <div className="text-sm text-neutral-700 mt-4">
                Width — {p.dimensions.w} cm<br />
                Length — {p.dimensions.l} cm<br />
                Height — {p.dimensions.h} cm
              </div>
            )}
          </div>
        </div>

        <aside>
          <div className="sticky top-28">
            <div className="border border-neutral-200 p-5">
              <div className="flex items-center justify-between">
                <div className="text-lg font-bold tracking-widest">{p.brand.toUpperCase()}</div>
                <div className="flex gap-2 text-neutral-500">
                  <Heart className="w-4 h-4" /><Share2 className="w-4 h-4" /><Flag className="w-4 h-4" />
                </div>
              </div>
              <div className="mt-4 font-semibold">{p.name}</div>

              <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
                {p.price === 0 ? "Free download: This 3D Model is provided by a Premium Brand." : "Premium digital product. Instant download after purchase."}
              </div>

              <div className="mt-5 flex items-end justify-between">
                <div>
                  <div className="text-xs text-neutral-500">Price</div>
                  <div className="text-3xl font-bold text-emerald-600">
                    {p.price === 0 ? "Free" : formatPrice(p.price)}
                  </div>
                </div>
                <div className="text-right text-xs text-neutral-500">
                  <div>File size</div>
                  <div className="font-semibold text-neutral-800">{p.fileSizeMb} Mb</div>
                </div>
              </div>

              <BuyBox product={p} />

              <div className="mt-4 text-xs text-neutral-500">Secure checkout · Instant download · <Link href="/license" className="underline">License info</Link></div>
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-20">
        <h2 className="text-2xl font-semibold text-center mb-8">Other 3D Models by {p.brand}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {related.map((r) => <ProductCard key={r.id} p={r} />)}
        </div>
      </section>

      <section className="mt-20">
        <h2 className="text-2xl font-semibold text-center mb-8">You May Also Like</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {youMayLike.map((r) => <ProductCard key={r.id} p={r} />)}
        </div>
      </section>

      <section className="mt-20 mb-10">
        <h2 className="text-2xl font-semibold text-center mb-8">New Arrivals</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {products.slice(0, 4).map((r) => <ProductCard key={r.id} p={r} />)}
        </div>
      </section>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <tr>
      <td className="font-semibold py-1 pr-8">{k}</td>
      <td className="text-neutral-700 underline decoration-dotted">{v}</td>
    </tr>
  );
}
