import { Link } from "react-router";

const featuredHighlights = [
  {
    title: "Curated Selection",
    description: "Thoughtfully chosen products and services vetted for everyday reliability.",
  },
  {
    title: "Transparent Pricing",
    description: "Clear packages and upfront quotes with zero hidden fees.",
  },
  {
    title: "Fast Turnaround",
    description: "Streamlined ordering and responsive support from start to finish.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-slate-50 border-b border-slate-200 py-14 sm:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-100 px-3 py-1 rounded-full mb-4">
            Welcome to Our Store
          </span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 mb-4 sm:mb-5">
            Modern Solutions &amp; Quality Products in One Place
          </h1>
          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mb-8">
            Browse our core services, learn how we work, or reach out directly to plan a custom order.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Link
              to="/services"
              className="w-full sm:w-auto bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Explore Services
            </Link>
            <Link
              to="/about"
              className="w-full sm:w-auto bg-white text-slate-800 border border-slate-300 px-6 py-3 rounded-lg font-medium hover:bg-slate-100 transition-colors"
            >
              About Us
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="max-w-6xl mx-auto py-12 sm:py-16 px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-6 sm:mb-8 text-center sm:text-left">
          Why Work With Us
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {featuredHighlights.map((item) => (
            <div
              key={item.title}
              className="p-5 sm:p-6 rounded-xl border border-slate-200 bg-white text-center sm:text-left"
            >
              <h3 className="text-base sm:text-lg font-semibold text-slate-900 mb-2">
                {item.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}