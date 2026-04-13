import Link from "next/link";
import { CheckCircle2, Download } from "lucide-react";

export default function SuccessPage() {
  return (
    <div className="max-w-[700px] mx-auto px-4 py-24 text-center">
      <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto" />
      <h1 className="text-3xl font-semibold mt-6">Payment Successful!</h1>
      <p className="text-neutral-600 mt-3">Thank you for your purchase. Your files are ready to download.</p>

      <div className="mt-10 border border-neutral-200 p-6 text-left">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-semibold">lexxus-order-LX-58412.zip</div>
            <div className="text-xs text-neutral-500">Includes all purchased items · Expires in 7 days</div>
          </div>
          <a href="#" className="btn-primary"><Download className="w-4 h-4 mr-2" /> Download ZIP</a>
        </div>
      </div>

      <div className="mt-10 flex justify-center gap-4">
        <Link href="/account/orders" className="btn-outline">View Orders</Link>
        <Link href="/models" className="btn-primary">Continue Shopping</Link>
      </div>
    </div>
  );
}
