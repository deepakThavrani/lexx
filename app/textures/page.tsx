import PageHeader from "@/components/PageHeader";

const textures = [
  { name: "Oak Wood 01", image: "https://images.unsplash.com/photo-1566312922674-02a2c0ce3a11?w=500", category: "Wood" },
  { name: "Marble Carrara", image: "https://images.unsplash.com/photo-1558346489-19413928158b?w=500", category: "Stone" },
  { name: "Linen Fabric", image: "https://images.unsplash.com/photo-1528475478853-5b89e2a0cb0f?w=500", category: "Fabric" },
  { name: "Concrete Raw", image: "https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?w=500", category: "Stone" },
  { name: "Walnut Veneer", image: "https://images.unsplash.com/photo-1533654369820-1b01c69b9f7a?w=500", category: "Wood" },
  { name: "Velvet Teal", image: "https://images.unsplash.com/photo-1528825871115-3581a5387919?w=500", category: "Fabric" },
  { name: "Travertine", image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=500", category: "Stone" },
  { name: "Brass Brushed", image: "https://images.unsplash.com/photo-1618255559412-a7b0b3867a31?w=500", category: "Metal" },
];

export default function TexturesPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-10">
      <PageHeader title="Textures" crumb="Lexxus / Textures" />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {textures.map((t) => (
          <div key={t.name} className="card group block cursor-pointer">
            <div className="aspect-square bg-neutral-100 overflow-hidden">
              <img src={t.image} alt={t.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-sm">{t.name}</h3>
              <p className="text-xs text-neutral-500 mt-1">{t.category}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
