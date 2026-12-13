import { useState } from "react";
import { NavLink } from "react-router";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const getLinkClass = ({ isActive }) =>
    isActive
      ? "text-blue-600 font-semibold border-b-2 border-blue-600 pb-1"
      : "text-slate-600 hover:text-slate-900 pb-1 transition-colors";

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-slate-200">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <NavLink
          to="/"
          end
          onClick={closeMenu}
          className="text-xl font-bold tracking-tight text-slate-900"
        >
          Storefront
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6 text-sm lg:text-base">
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

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="md:hidden inline-flex items-center justify-center rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 flex flex-col gap-3 text-sm">
          <NavLink to="/" end onClick={closeMenu} className={getLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" onClick={closeMenu} className={getLinkClass}>
            About
          </NavLink>
          <NavLink to="/services" onClick={closeMenu} className={getLinkClass}>
            Services
          </NavLink>
          <NavLink
            to="/contact"
            onClick={closeMenu}
            className="mt-1 text-center bg-blue-600 text-white px-4 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Contact Us
          </NavLink>
        </div>
      )}
    </header>
  );
}