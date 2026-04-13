import PageHeader from "@/components/PageHeader";

export default function LicensePage() {
  return (
    <div className="max-w-[800px] mx-auto px-4 py-14">
      <PageHeader title="License Terms" />
      <div className="space-y-4 text-sm text-neutral-700 leading-relaxed">
        <p>Every asset on Lexxus is sold under one of three licenses:</p>
        <ul className="list-disc pl-5 space-y-2">
          <li><b>Standard</b> — personal and small commercial use.</li>
          <li><b>Extended</b> — unlimited commercial projects.</li>
          <li><b>Editorial</b> — news and editorial use only.</li>
        </ul>
        <p>Refer to each product page for the specific license included.</p>
      </div>
    </div>
  );
}
