import PageHeader from "@/components/PageHeader";

export default function FeedbackPage() {
  return (
    <div className="max-w-[700px] mx-auto px-4 py-14">
      <PageHeader title="Send us Feedback" />
      <form className="card p-6 space-y-4">
        <div>
          <label className="block text-xs text-neutral-600 mb-1">Your Email</label>
          <input type="email" className="w-full border border-neutral-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-black" />
        </div>
        <div>
          <label className="block text-xs text-neutral-600 mb-1">Subject</label>
          <input className="w-full border border-neutral-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-black" />
        </div>
        <div>
          <label className="block text-xs text-neutral-600 mb-1">Message</label>
          <textarea rows={6} className="w-full border border-neutral-300 rounded-lg px-3 py-2.5 text-sm outline-none focus:border-black" />
        </div>
        <button type="button" className="btn-primary w-full">Send Feedback</button>
      </form>
    </div>
  );
}
