import Link from "next/link";
import { brands } from "@/lib/data";

export default function BrandsPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 lg:px-8 py-12">
      <h1 className="text-3xl font-semibold mb-8">Brands</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {brands.map((b) => (
          <Link key={b} href={`/brands/${b}`} className="card p-8 text-center">
            <div className="text-xl font-bold tracking-wider">{b.toUpperCase()}</div>
            <div className="text-xs text-neutral-500 mt-2">Premium 3D Brand</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
