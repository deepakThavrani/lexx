import Link from "next/link";
import { Download, Package, Heart, Settings } from "lucide-react";
import { products } from "@/lib/data";

export default function DownloadsPage() {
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
          <h2 className="font-semibold mb-4">Your Downloads</h2>
          <div className="space-y-3">
            {products.slice(0, 4).map((p) => (
              <div key={p.id} className="flex items-center gap-4 card p-4">
                <img src={p.image} className="w-16 h-16 rounded object-cover" />
                <div className="flex-1">
                  <div className="font-medium text-sm">{p.name}</div>
                  <div className="text-xs text-neutral-500">{p.brand} · {p.fileSizeMb} Mb</div>
                </div>
                <a href="#" className="btn-primary !py-1.5"><Download className="w-4 h-4 mr-1" /> Download</a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
