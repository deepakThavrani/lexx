"use client";
import { useCart } from "@/lib/cart";
import { Product } from "@/lib/data";
import { useRouter } from "next/navigation";
import { ShoppingBag, Download, Zap } from "lucide-react";

export default function BuyBox({ product }: { product: Product }) {
  const { add } = useCart();
  const router = useRouter();

  const buyNow = () => {
    add(product);
    router.push("/checkout");
  };

  return (
    <div className="mt-4 space-y-2">
      <button onClick={buyNow} className="btn-primary w-full !py-3 text-base">
        <Zap className="w-4 h-4 mr-2" /> Buy Now
      </button>
      <button onClick={() => add(product)} className="btn-outline w-full">
        <ShoppingBag className="w-4 h-4 mr-2" /> Add to Cart
      </button>
      {product.price === 0 && (
        <a href="#" className="w-full flex items-center justify-center gap-2 mt-2 text-sm text-emerald-700 font-medium underline">
          <Download className="w-4 h-4" /> Or download free preview
        </a>
      )}
    </div>
  );
}
