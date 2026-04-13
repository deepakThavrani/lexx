import Link from "next/link";
import { Download, Package, Heart, Settings } from "lucide-react";

export default function AccountSettingsPage() {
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

        <div className="space-y-6 max-w-xl">
          <div className="card p-6 space-y-4">
            <h3 className="font-semibold">Profile</h3>
            <div>
              <label className="block text-xs text-neutral-600 mb-1">Full name</label>
              <input defaultValue="Alex Novak" className="w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm" />
            </div>
            <div>
              <label className="block text-xs text-neutral-600 mb-1">Email</label>
              <input defaultValue="alex@studio.io" className="w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm" />
            </div>
          </div>

          <div className="card p-6 space-y-4">
            <h3 className="font-semibold">Change Password</h3>
            <input type="password" placeholder="Current password" className="w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm" />
            <input type="password" placeholder="New password" className="w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm" />
          </div>

          <button className="btn-primary">Save Changes</button>
        </div>
      </div>
    </div>
  );
}
