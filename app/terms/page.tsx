import PageHeader from "@/components/PageHeader";

export default function TermsPage() {
  return (
    <div className="max-w-[800px] mx-auto px-4 py-14">
      <PageHeader title="Terms of Service" />
      <div className="space-y-4 text-sm text-neutral-700 leading-relaxed">
        <p>By using Lexxus you agree to these terms. Please read carefully.</p>
        <h2 className="font-semibold text-base mt-6">Accounts</h2>
        <p>You are responsible for keeping your login credentials secure.</p>
        <h2 className="font-semibold text-base mt-6">Purchases</h2>
        <p>All digital products are delivered instantly upon payment. Pricing is in USD unless otherwise noted.</p>
        <h2 className="font-semibold text-base mt-6">Prohibited use</h2>
        <p>You may not resell or redistribute purchased assets outside the granted license.</p>
      </div>
    </div>
  );
}
