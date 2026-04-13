"use client";
import { useRouter } from "next/navigation";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/currency";
import { useState } from "react";
import { CreditCard, Lock } from "lucide-react";

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const pay = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      clear();
      router.push("/checkout/success");
    }, 1200);
  };

  return (
    <div className="max-w-[1100px] mx-auto px-4 lg:px-8 py-10">
      <h1 className="text-3xl font-semibold mb-8">Checkout</h1>
      <div className="grid lg:grid-cols-[1fr_380px] gap-10">
        <form onSubmit={pay} className="space-y-6">
          <section className="border border-neutral-200 p-6">
            <h3 className="font-semibold mb-4">Billing Details</h3>
            <div className="grid grid-cols-2 gap-4">
              <Input label="First name" />
              <Input label="Last name" />
              <Input label="Email" type="email" className="col-span-2" />
              <Input label="Country" className="col-span-2" />
            </div>
          </section>

          <section className="border border-neutral-200 p-6">
            <h3 className="font-semibold mb-4 flex items-center gap-2"><CreditCard className="w-4 h-4" /> Payment Method</h3>
            <div className="grid gap-4">
              <Input label="Card Number" placeholder="4242 4242 4242 4242" />
              <div className="grid grid-cols-2 gap-4">
                <Input label="Expiry" placeholder="MM/YY" />
                <Input label="CVC" placeholder="123" />
              </div>
            </div>
          </section>

          <button type="submit" disabled={loading || items.length === 0} className="btn-primary w-full disabled:opacity-50">
            <Lock className="w-4 h-4 mr-2" />
            {loading ? "Processing..." : `Pay ${formatPrice(total * 1.1)}`}
          </button>
        </form>

        <aside className="h-fit border border-neutral-200 p-6">
          <h3 className="font-semibold mb-4">Order Summary</h3>
          {items.map((i) => (
            <div key={i.id} className="flex gap-3 mb-3">
              <img src={i.image} className="w-14 h-14 rounded object-cover" />
              <div className="flex-1 text-sm">
                <div className="font-medium truncate">{i.name}</div>
                <div className="text-xs text-neutral-500">Qty {i.qty}</div>
              </div>
              <div className="text-sm font-semibold">{formatPrice(i.price * i.qty)}</div>
            </div>
          ))}
          <div className="border-t border-neutral-200 my-4" />
          <div className="flex justify-between text-sm mb-2"><span>Subtotal</span><span>{formatPrice(total)}</span></div>
          <div className="flex justify-between text-sm mb-2"><span>Tax</span><span>{formatPrice(total * 0.1)}</span></div>
          <div className="flex justify-between font-semibold mt-3"><span>Total</span><span>{formatPrice(total * 1.1)}</span></div>
        </aside>
      </div>
    </div>
  );
}

function Input({ label, className = "", ...rest }: any) {
  return (
    <label className={`block ${className}`}>
      <span className="text-xs text-neutral-600">{label}</span>
      <input {...rest} className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2 text-sm outline-none focus:border-black" />
    </label>
  );
}
