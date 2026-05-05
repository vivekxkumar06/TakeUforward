import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="bg-[#1D1C20] text-white w-full px-6 py-3 shadow-md fixed top-0 left-0 z-50">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            className="h-5"
            src="https://img.icons8.com/ios_filled/1200/vercel.jpg"
            alt="logo"
          />
          <h4 className="font-semibold text-sm">takeUforward AI</h4>
        </div>

        {/* Desktop Nav */}
        <ul className="hidden md:flex gap-7 text-md">
          <li className="hover:text-red-500 cursor-pointer transition-colors">
            Home
          </li>
          <li className="hover:text-red-500 cursor-pointer transition-colors">
            Pricing
          </li>
          <li className="hover:text-red-500 cursor-pointer transition-colors">
            Resources
          </li>
        </ul>

        {/* Desktop Login + Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <button className="hidden md:block bg-[#EA763F] border border-amber-950 px-4 py-2 rounded-b-md hover:bg-red-700 transition-colors text-sm">
            Login
          </button>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5 h-0.5 bg-white transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-white transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-5 h-0.5 bg-white transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-60 mt-3" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col gap-4 pb-4 border-t border-white/10 pt-4 text-sm">
          <li className="hover:text-red-500 cursor-pointer transition-colors">
            Home
          </li>
          <li className="hover:text-red-500 cursor-pointer transition-colors">
            Pricing
          </li>
          <li className="hover:text-red-500 cursor-pointer transition-colors">
            Resources
          </li>
        </ul>
        <button className="w-full bg-[#EA763F] border border-amber-950 px-4 py-2 rounded-b-md hover:bg-red-700 transition-colors text-sm mb-2">
          Login
        </button>
      </div>
    </div>
  );
}
