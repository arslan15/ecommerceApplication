import { NavLink } from "react-router";

export default function Navbar() {
  const getLinkClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
      : "text-slate-600 hover:text-slate-900 pb-1 transition-colors";

  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <NavLink to="/" end className="text-xl font-bold tracking-tight text-slate-900">
          Storefront
        </NavLink>

        <div className="flex items-center gap-6 text-sm sm:text-base">
          <NavLink to="/" end className={getLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={getLinkClass}>
            About
          </NavLink>
          <NavLink to="/services" className={getLinkClass}>
            Services
          </NavLink>
          <NavLink
            to="/contact"
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            Contact Us
          </NavLink>
        </div>
      </nav>
    </header>
  );
}