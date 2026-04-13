"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";

export default function LoginPage() {
  const router = useRouter();
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md border border-neutral-200 p-8">
        <div className="flex justify-center mb-6"><Logo /></div>
        <h1 className="text-2xl font-semibold text-center">Sign in to Lexxus</h1>
        <form className="mt-6 space-y-4" onSubmit={(e) => { e.preventDefault(); router.push("/account"); }}>
          <label className="block">
            <span className="text-xs text-neutral-600">Email</span>
            <input type="email" className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-black" />
          </label>
          <label className="block">
            <span className="text-xs text-neutral-600">Password</span>
            <input type="password" className="mt-1 w-full border border-neutral-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-black" />
          </label>
          <button className="btn-primary w-full">Sign in</button>
        </form>
        <div className="text-center text-xs text-neutral-500 mt-6">
          Don't have an account? <Link href="/signup" className="text-black font-medium underline">Sign up</Link>
        </div>
      </div>
    </div>
  );
}
