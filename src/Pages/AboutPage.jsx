import { Link } from "react-router";

const stats = [
  { label: "Completed Orders", value: "1,200+" },
  { label: "Repeat Clients", value: "85%" },
  { label: "Average Response Time", value: "< 24 hrs" },
];

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto py-16 px-6 space-y-16">
      {/* Story Block */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900">About Our Brand</h1>
          <p className="text-slate-600 leading-relaxed">
            We built this storefront to combine clean design, practical offerings, and direct customer communication without bloated workflows.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Whether you are placing a standard order or requesting custom work, every detail is handled carefully from inquiry to delivery.
          </p>
          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-block bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="h-64 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-500 text-sm">
          Replace with your studio or brand image
        </div>
      </section>

      {/* Stats Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-slate-200 pt-12">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-1">{stat.value}</div>
            <div className="text-sm text-slate-600">{stat.label}</div>
          </div>
        ))}
      </section>
    </div>
  );
}