"use client";
import Link from "next/link";
import { Search, ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import Logo from "./Logo";
import { categories } from "@/lib/data";
import { useCart } from "@/lib/cart";

export default function Header() {
  const [open, setOpen] = useState(false);
  const { items } = useCart();

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-neutral-200">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-4 flex items-center gap-4">
        <Logo />

        <div className="hidden md:flex flex-1 max-w-2xl mx-auto relative">
          <div className="flex items-center w-full bg-neutral-100 px-5 py-2.5">
            <Search className="w-4 h-4 text-neutral-500" />
            <input
              placeholder="What are you looking for?"
              className="flex-1 bg-transparent outline-none text-sm ml-3"
            />
            <button className="bg-black text-white px-4 py-1.5 text-xs font-medium">
              Search
            </button>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-3 text-sm">
          <select className="bg-transparent text-xs outline-none">
            <option>English</option><option>Spanish</option>
          </select>
          <select className="bg-transparent text-xs outline-none">
            <option>USD ($)</option><option>EUR (€)</option><option>INR (₹)</option><option>GBP (£)</option>
          </select>
          <Link href="/cart" className="relative">
            <ShoppingBag className="w-5 h-5" />
            {items.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                {items.length}
              </span>
            )}
          </Link>
          <Link href="/login" className="btn-outline !py-1.5 !px-4">Sign in</Link>
        </div>

        <button className="md:hidden ml-auto" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <nav className="hidden md:block border-t border-neutral-200">
        <ul className="max-w-[1400px] mx-auto px-4 lg:px-8 flex gap-7 text-sm py-3">
          {categories.map((c) => (
            <li key={c.name}>
              <Link href={c.href} className="hover:text-brand-accent transition">{c.name}</Link>
            </li>
          ))}
        </ul>
      </nav>

      {open && (
        <div className="md:hidden border-t border-neutral-200 px-4 py-4 space-y-3">
          <div className="flex items-center bg-neutral-100 rounded-full px-4 py-2">
            <Search className="w-4 h-4" />
            <input placeholder="Search" className="bg-transparent outline-none text-sm ml-2 flex-1" />
          </div>
          {categories.map((c) => (
            <Link key={c.name} href={c.href} className="block py-1.5 text-sm">{c.name}</Link>
          ))}
          <Link href="/cart" className="block py-1.5 text-sm">Cart ({items.length})</Link>
          <Link href="/login" className="btn-primary w-full">Sign in</Link>
        </div>
      )}
    </header>
  );
}
