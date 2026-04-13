import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";

export default function BrandDetailPage({ params }: { params: { slug: string } }) {
  const brand = decodeURIComponent(params.slug);
  const items = products.filter((p) => p.brand.toLowerCase() === brand.toLowerCase());

  return (
    <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10">
      <div className="mb-10 p-10 bg-gradient-to-br from-neutral-900 to-neutral-700 text-white">
        <div className="text-xs tracking-widest opacity-70">LEXXUS BRAND</div>
        <h1 className="text-4xl font-bold tracking-wider mt-2">{brand.toUpperCase()}</h1>
        <p className="mt-4 max-w-xl text-sm opacity-80">Premium digital products crafted by {brand}.</p>
      </div>
      <PageHeader title={`Products by ${brand}`} />
      {items.length === 0 ? (
        <p className="text-neutral-500">No products yet.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {items.map((p) => <ProductCard key={p.id} p={p} />)}
        </div>
      )}
    </div>
  );
}
