"use client";

import { useState } from "react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 w-full z-50 border-b border-black/10">
      <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-10 xl:px-25">
        <div className="flex items-center justify-between h-24 sm:h-[106px]">
          {/* Logo */}
          <a href="#" className="flex items-center h-full shrink-0" aria-label="Ctrl Alt Health home">
            <img
              src="/logo-ctrl.jpeg"
              alt="Ctrl Alt Health"
              className="h-[76px] w-[76px] rounded-[22px] bg-white object-contain p-1 shadow-sm ring-1 ring-black/10 sm:h-[92px] sm:w-[92px]"
            />
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {["Home", "Pages", "Blogs", "Elements", "Contact Us"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="px-4 py-7 text-lg font-medium text-[var(--secondary)] hover:text-[var(--primary)] transition-colors"
                >
                  {item}
                </a>
              )
            )}
          </nav>

          {/* Appointment Button */}
          <div className="flex items-center gap-4">
            <a href="#appointment" className="btn-gradient hidden sm:inline-block">
              Appointment
            </a>

            {/* Mobile Toggle */}
            <button
              className="lg:hidden flex flex-col gap-1.5 p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <span className="block w-6 h-0.5 bg-[var(--secondary)]" />
              <span className="block w-5 h-0.5 bg-[var(--secondary)]" />
              <span className="block w-4 h-0.5 bg-[var(--secondary)]" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
          <nav className="container py-4 flex flex-col">
            {["Home", "Pages", "Blogs", "Elements", "Contact Us"].map(
              (item) => (
                <a
                  key={item}
                  href="#"
                  className="py-3 text-base font-medium text-[var(--secondary)] hover:text-[var(--primary)] border-b border-gray-100"
                >
                  {item}
                </a>
              )
            )}
            <a href="#appointment" className="btn-gradient mt-4 text-center sm:hidden">
              Appointment
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
