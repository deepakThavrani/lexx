import PageHeader from "@/components/PageHeader";

export default function AboutPage() {
  return (
    <div className="max-w-[900px] mx-auto px-4 py-14">
      <PageHeader title="About Lexxus" />
      <div className="space-y-5 text-neutral-700 leading-relaxed">
        <p>Lexxus is a premium marketplace for digital products — 3D models, scenes, textures and design assets — curated from world-class brands and independent artists.</p>
        <p>Our mission is to give designers instant access to production-ready assets and give creators a fair, premium distribution channel.</p>
        <p>Founded in 2026, Lexxus serves thousands of studios across architecture, interior design, advertising and game development.</p>
      </div>
      <div className="grid grid-cols-3 gap-6 mt-12 text-center">
        <div><div className="text-3xl font-bold">1,284+</div><div className="text-xs text-neutral-500 mt-1">Products</div></div>
        <div><div className="text-3xl font-bold">612</div><div className="text-xs text-neutral-500 mt-1">Customers</div></div>
        <div><div className="text-3xl font-bold">42</div><div className="text-xs text-neutral-500 mt-1">Brands</div></div>
      </div>
    </div>
  );
}
