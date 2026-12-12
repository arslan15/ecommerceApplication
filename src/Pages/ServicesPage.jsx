import { Link } from "react-router";

const services = [
  {
    id: "custom-build",
    badge: "Popular",
    title: "Custom Orders & Setup",
    description:
      "Tailored solutions configured to your exact specifications, timeline, and budget.",
    deliverables: ["Requirement review", "Custom configuration", "Priority support"],
  },
  {
    id: "store-bundles",
    badge: "Value",
    title: "Starter & Growth Bundles",
    description:
      "Ready-to-launch packages combining core items at a bundled rate.",
    deliverables: ["Bundled pricing", "Step-by-step onboarding", "Standard warranty"],
  },
  {
    id: "ongoing-care",
    badge: "Support",
    title: "Ongoing Maintenance",
    description:
      "Continuous updates, adjustments, and assistance after your initial order.",
    deliverables: ["Regular check-ins", "Fast issue resolution", "Flexible monthly terms"],
  },
];

export default function ServicesPage() {
  return (
    <div className="max-w-6xl mx-auto py-16 px-6 space-y-14">
      <section className="max-w-2xl">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">Our Services</h1>
        <p className="text-slate-600">
          Choose a service package below or contact us for a tailored quote.
        </p>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service) => (
          <div
            key={service.id}
            className="border border-slate-200 rounded-xl p-6 bg-white flex flex-col justify-between"
          >
            <div>
              <span className="inline-block text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full mb-4">
                {service.badge}
              </span>
              <h2 className="text-xl font-semibold text-slate-900 mb-2">{service.title}</h2>
              <p className="text-slate-600 text-sm leading-relaxed mb-5">
                {service.description}
              </p>
              <ul className="space-y-2 text-sm text-slate-700 mb-6">
                {service.deliverables.map((item) => (
                  <li key={item}>&#10003; {item}</li>
                ))}
              </ul>
            </div>

            <Link
              to="/contact"
              className="block text-center bg-slate-900 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors"
            >
              Inquire About This
            </Link>
          </div>
        ))}
      </section>
    </div>
  );
}