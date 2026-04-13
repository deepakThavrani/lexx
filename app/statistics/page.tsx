import PageHeader from "@/components/PageHeader";

export default function StatisticsPage() {
  const stats = [
    { label: "Total Downloads", value: "284,520" },
    { label: "Active Creators", value: "42" },
    { label: "Happy Customers", value: "612" },
    { label: "Countries Served", value: "78" },
  ];
  return (
    <div className="max-w-[1200px] mx-auto px-4 py-14">
      <PageHeader title="Platform Statistics" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
        {stats.map((s) => (
          <div key={s.label} className="card p-8 text-center">
            <div className="text-3xl font-bold">{s.value}</div>
            <div className="text-xs text-neutral-500 mt-2">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
