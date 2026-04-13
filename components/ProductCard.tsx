import Link from "next/link";
import { Eye, Heart, Calendar, Bookmark } from "lucide-react";
import { Product } from "@/lib/data";
import { formatPrice } from "@/lib/currency";

export default function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/product/${p.slug}`} className="card group block">
      <div className="relative aspect-square bg-neutral-100 overflow-hidden">
        <img src={p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition">
          <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow"><Heart className="w-4 h-4" /></button>
          <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow"><Bookmark className="w-4 h-4" /></button>
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-sm">{p.name}</h3>
        <div className="flex items-center gap-3 text-[11px] text-neutral-500 mt-1.5">
          <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{p.views}</span>
          <span className="flex items-center gap-1"><Heart className="w-3 h-3" />{p.likes}</span>
          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{p.date}</span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-xs text-neutral-600">{p.brand}</span>
          <span className="text-emerald-600 font-semibold text-sm">
            {p.price === 0 ? "Free" : formatPrice(p.price)}
          </span>
        </div>
      </div>
    </Link>
  );
}
