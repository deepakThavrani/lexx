import PageHeader from "@/components/PageHeader";

const faqs = [
  { q: "How do I download my purchased files?", a: "After a successful purchase, you'll land on the success page with an immediate ZIP download. You can also re-download from My Account → Downloads for 7 days." },
  { q: "What license do I get?", a: "Pro plan includes a standard commercial license. Studio plan includes an extended commercial license." },
  { q: "Can I get a refund?", a: "Digital downloads are refundable within 14 days if the file is broken or not as described." },
  { q: "Which file formats do you provide?", a: "Most 3D models include .max, .fbx, .obj, SketchUp, and PBR textures." },
  { q: "Do you offer team plans?", a: "Yes — the Studio plan supports teams. Contact sales for multi-seat options." },
];

export default function FaqPage() {
  return (
    <div className="max-w-[800px] mx-auto px-4 py-14">
      <PageHeader title="Frequently Asked Questions" />
      <div className="space-y-4">
        {faqs.map((f) => (
          <details key={f.q} className="card p-5">
            <summary className="font-semibold cursor-pointer">{f.q}</summary>
            <p className="text-sm text-neutral-600 mt-3">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
