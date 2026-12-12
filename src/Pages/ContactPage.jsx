import { useState } from "react";

const initialForm = {
  name: "",
  email: "",
  service: "Custom Orders & Setup",
  message: "",
};

export default function ContactPage() {
  const [formData, setFormData] = useState(initialForm);
  const [submittedName, setSubmittedName] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedName(formData.name);
    setFormData(initialForm);
  };

  return (
    <div className="max-w-5xl mx-auto py-16 px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
      {/* Contact Information */}
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-3">Contact Us</h1>
          <p className="text-slate-600">
            Have a question or project inquiry? Fill out the form and we will get back to you.
          </p>
        </div>

        <div className="space-y-3 text-sm text-slate-700 border-t border-slate-200 pt-6">
          <p><span className="font-semibold text-slate-900">Email:</span> hello@example.com</p>
          <p><span className="font-semibold text-slate-900">Phone:</span> +1 (555) 019-2834</p>
          <p><span className="font-semibold text-slate-900">Availability:</span> Monday – Friday, 9:00 AM – 6:00 PM</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
        {submittedName ? (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-emerald-700">Message Sent</h2>
            <p className="text-sm text-slate-700">
              Thank you, {submittedName}. We have received your message and will reply soon.
            </p>
            <button
              type="button"
              onClick={() => setSubmittedName("")}
              className="text-sm font-medium text-blue-600 hover:underline"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={formData.name}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label htmlFor="service" className="block text-sm font-medium text-slate-700 mb-1">
                Topic / Service
              </label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Custom Orders & Setup">Custom Orders &amp; Setup</option>
                <option value="Starter & Growth Bundles">Starter &amp; Growth Bundles</option>
                <option value="Ongoing Maintenance">Ongoing Maintenance</option>
                <option value="General Question">General Question</option>
              </select>
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </div>
  );
}