import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";

export default function ModelsPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
        <div>
          <div className="text-xs text-neutral-500">Lexxus / 3D Models</div>
          <h1 className="text-3xl font-semibold mt-1">3D Models</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {["All", "Sofas", "Chairs", "Desks", "Decor"].map((c) => (
            <button key={c} className="px-4 py-1.5 rounded-full border border-neutral-300 text-xs hover:bg-black hover:text-white transition">
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {products.map((p) => <ProductCard key={p.id} p={p} />)}
      </div>
    </div>
  );
}
