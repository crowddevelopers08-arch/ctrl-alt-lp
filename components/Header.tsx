"use client";

import { useState } from "react";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 w-full z-50 border-b border-black/10">
      <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-10 xl:px-25">
        <div className="relative flex items-center h-24 sm:h-[106px]">
          {/* Logo */}
          <a href="#" className="flex items-center h-full shrink-0" aria-label="Ctrl Alt Health home">
            <img
              src="/logo-ctrl.jpeg"
              alt="Ctrl Alt Health"
              className="h-[76px] w-[76px] rounded-[22px] bg-white object-contain p-1 shadow-sm ring-1 ring-black/10 sm:h-[92px] sm:w-[92px]"
            />
          </a>

          {/* Desktop Nav */}
          <nav className="absolute left-1/2 -translate-x-1/2 hidden lg:flex items-center rounded-full bg-[#fff1ea] px-1.5 py-1.5 shadow-sm">
            {[
              { label: "Home", href: "#" },
              { label: "Weight Management", href: "#weight-management" },
              { label: "Programme", href: "#weight-programme" },
              { label: "Services", href: "#services" },
              { label: "FAQ", href: "#faq" },
            ].map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2.5 text-[16px] font-medium text-[var(--secondary)] hover:bg-white/70 hover:text-[var(--primary)] transition-colors"
              >
                {item.label}
                {index > 0 && (
                  <svg className="h-3 w-3 text-[var(--body-color)]" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path d="M8 0 9.9 6.1 16 8l-6.1 1.9L8 16l-1.9-6.1L0 8l6.1-1.9L8 0Z" />
                  </svg>
                )}
              </a>
            ))}
          </nav>

          {/* Appointment Button */}
          <div className="ml-auto flex items-center gap-4">
            <a href="#appointment" className="btn-gradient hidden sm:inline-block">
              Appointment
            </a>

            {/* Mobile Toggle */}
            <button
              className="lg:hidden flex flex-col items-end gap-1.5 p-2"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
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
            {[
              { label: "Home", href: "#" },
              { label: "About", href: "#about" },
              { label: "Programme", href: "#weight-programme" },
              { label: "Services", href: "#services" },
              { label: "FAQ", href: "#faq" },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="py-3 text-base font-medium text-[var(--secondary)] hover:text-[var(--primary)] border-b border-gray-100"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a href="#appointment" className="btn-gradient mt-4 text-center sm:hidden">
              Appointment
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
