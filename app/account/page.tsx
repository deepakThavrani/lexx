import Link from "next/link";
import { Download, Package, Heart, Settings } from "lucide-react";

export default function AccountPage() {
  const orders = [
    { id: "LX-58412", date: "12.03.2026", items: 2, total: "$ 10,340", status: "Completed" },
    { id: "LX-58301", date: "06.03.2026", items: 1, total: "$ 1,297", status: "Completed" },
  ];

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
          <h2 className="font-semibold mb-4">Recent Orders</h2>
          <div className="border border-neutral-200 overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-neutral-50 text-neutral-600">
                <tr>
                  <th className="text-left px-5 py-3 font-medium">Order ID</th>
                  <th className="text-left px-5 py-3 font-medium">Date</th>
                  <th className="text-left px-5 py-3 font-medium">Items</th>
                  <th className="text-left px-5 py-3 font-medium">Total</th>
                  <th className="text-left px-5 py-3 font-medium">Status</th>
                  <th className="text-left px-5 py-3 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-t border-neutral-200">
                    <td className="px-5 py-3 font-medium">{o.id}</td>
                    <td className="px-5 py-3">{o.date}</td>
                    <td className="px-5 py-3">{o.items}</td>
                    <td className="px-5 py-3">{o.total}</td>
                    <td className="px-5 py-3"><span className="text-xs bg-emerald-50 text-emerald-700 rounded-full px-2.5 py-0.5">{o.status}</span></td>
                    <td className="px-5 py-3"><a className="text-xs underline flex items-center gap-1"><Download className="w-3 h-3" /> Download</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
