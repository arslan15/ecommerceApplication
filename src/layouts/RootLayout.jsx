import { Link, Outlet } from "react-router";
import Navbar from "../shared/Navbar";

export default function RootLayout() {
  return (
    <div className="min-h-screen overflow-x-hidden flex flex-col bg-white text-slate-900">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-slate-50 py-8 px-4 sm:px-6 text-sm text-slate-600">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p>&copy; {new Date().getFullYear()} Storefront. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            <Link to="/" className="hover:text-slate-900">Home</Link>
            <Link to="/about" className="hover:text-slate-900">About</Link>
            <Link to="/services" className="hover:text-slate-900">Services</Link>
            <Link to="/contact" className="hover:text-slate-900">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}