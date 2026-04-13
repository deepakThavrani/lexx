import PageHeader from "@/components/PageHeader";

export default function PrivacyPage() {
  return (
    <div className="max-w-[800px] mx-auto px-4 py-14">
      <PageHeader title="Privacy Policy" />
      <div className="space-y-4 text-sm text-neutral-700 leading-relaxed">
        <p>Lexxus respects your privacy. This policy explains what we collect and how we use it.</p>
        <h2 className="font-semibold text-base mt-6">Information we collect</h2>
        <p>Account details, order history, and minimal analytics to improve the service.</p>
        <h2 className="font-semibold text-base mt-6">How we use it</h2>
        <p>To fulfill orders, deliver downloads, and communicate important account updates.</p>
        <h2 className="font-semibold text-base mt-6">Your rights</h2>
        <p>You can request deletion or export of your data any time by contacting support@lexxus.com.</p>
      </div>
    </div>
  );
}
