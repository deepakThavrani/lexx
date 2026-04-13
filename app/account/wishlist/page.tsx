import Link from "next/link";
import { Download, Package, Heart, Settings } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/data";

export default function WishlistPage() {
  return (
    <div className="max-w-[1200px] mx-auto px-4 lg:px-8 py-10">
      <h1 className="text-3xl font-semibold mb-8">My Account</h1>
      <div className="grid lg:grid-cols-[240px_1fr] gap-8">
        <aside className="space-y-1">
          {[
            { icon: Package, label: "Orders", href: "/account" },
            { icon: Download, label: "Downloads", href: "/account/downloads" },
            { icon: Heart, label: "Wishlist", href: "/account/wishlist" },
            { icon: Settings, label: "Settings", href: "/account/settings" },
          ].map((n) => (
            <Link key={n.label} href={n.href} className="flex items-center gap-3 px-4 py-2.5 rounded-lg hover:bg-neutral-100 text-sm">
              <n.icon className="w-4 h-4" /> {n.label}
            </Link>
          ))}
        </aside>

        <div>
          <h2 className="font-semibold mb-4">Wishlist</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {products.slice(0, 3).map((p) => <ProductCard key={p.id} p={p} />)}
          </div>
        </div>
      </div>
    </div>
  );
}
