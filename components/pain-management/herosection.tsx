"use client";

import { useEffect, useRef, useState } from "react";

const navLinks = [
  { label: "Pain Management", href: "#appointment" },
  { label: "Cervical Care", href: "#conditions" },
  { label: "Stroke Rehabilitation", href: "#weight-programme" },
  { label: "Consultation", href: "#consultation-enquiry" },
];
const highlights = ["Personalised Pain Assessment", "Integrative Pain Management", "Rehabilitation & Mobility Support", "Professional Consultation"];

export default function HeroSection() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [typedText, setTypedText] = useState("");
  const index = useRef(0);
  const forward = useRef(true);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const phrase = "etter Mobility.";
    const type = () => {
      index.current += forward.current ? 1 : -1;
      setTypedText(phrase.slice(0, index.current));
      if (index.current === phrase.length) {
        forward.current = false;
        timer = setTimeout(type, 1900);
      } else if (index.current === 0) {
        forward.current = true;
        timer = setTimeout(type, 500);
      } else {
        timer = setTimeout(type, forward.current ? 95 : 55);
      }
    };
    timer = setTimeout(type, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative overflow-hidden bg-[#171313]">
      <div className="absolute inset-0"><img src="/images/pain-management/hero-bg.png" alt="" className="h-full w-full object-cover" /><div className="absolute inset-0 bg-[#171313]/70" /></div>

      <nav className="relative z-20 flex items-center justify-between px-6 py-6 sm:px-10 xl:px-20 xl:py-8">
        <a href="#" aria-label="Ctrl Alt Health home" data-reveal data-reveal-delay="0"><img src="/logo-ctrl.jpeg" alt="Ctrl Alt Health" className="h-16 w-16 rounded-[18px] bg-white p-1 shadow-sm sm:h-[72px] sm:w-[72px]" /></a>
        <ul data-reveal data-reveal-delay="100" className="hidden items-center gap-6 lg:flex xl:gap-9">{navLinks.map((link, i) => <li key={link.label}><a href={link.href} className={`text-[15px] font-medium xl:text-base ${i === 0 ? "text-[var(--accent)]" : "text-white hover:text-[var(--accent)]"}`}>{link.label}</a></li>)}</ul>
        <a href="#appointment" data-reveal data-reveal-delay="180" className="pain-button hidden px-7 py-3.5 text-sm font-semibold uppercase tracking-[.08em] lg:inline-block xl:px-9 xl:py-4">Appointments</a>
        <button className="z-30 flex flex-col items-end gap-1.5 p-2 lg:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu"><span className="h-0.5 w-6 bg-white" /><span className="h-0.5 w-5 bg-white" /><span className="h-0.5 w-4 bg-white" /></button>
      </nav>

      {mobileOpen && <div className="absolute left-0 top-[96px] z-30 w-full bg-white px-6 py-4 shadow-lg lg:hidden">{navLinks.map((link) => <a key={link.label} href={link.href} onClick={() => setMobileOpen(false)} className="block border-b border-gray-100 py-3 font-medium text-[var(--secondary)]">{link.label}</a>)}</div>}

      <div className="relative z-10 flex min-h-[calc(100vh-104px)] items-center px-6 sm:px-10 xl:px-20">
        <div className="w-full lg:w-[48%] lg:pt-0 xl:w-[45%]">
          <span data-reveal data-reveal-delay="100" className="mb-5 block text-xs font-semibold uppercase tracking-[.2em] text-[var(--accent)] sm:text-sm">Pain Management & Rehabilitation</span>
          <h1 data-reveal data-reveal-delay="200" className="mb-6 text-[34px] font-bold leading-[1.15] text-white sm:text-[43px] xl:text-[52px] 2xl:text-[60px]">Don&apos;t Let Pain Hold You Back. Take the First Step Towards <span className="relative inline-block text-[var(--accent)]"><span className="invisible">Better Mobility.</span><span className="absolute left-0 top-0 whitespace-nowrap">B{typedText}<i className="ml-0.5 inline-block h-[.85em] w-[3px] animate-pulse bg-[var(--accent)] align-middle" /></span></span></h1>
          <div data-reveal data-reveal-delay="260" className="mb-6 flex justify-center lg:hidden"><div className="h-[300px] w-[240px] overflow-hidden rounded-[50%] border-[3px] border-[var(--primary)] sm:h-[360px] sm:w-[280px]"><img src="/images/pain-management/pain-hero-1.webp" alt="Pain management rehabilitation specialist" className="h-full w-full object-cover" /></div></div>
          <p data-reveal data-reveal-delay="300" className="mb-4 max-w-[520px] text-[15px] leading-[1.75] text-white/75 sm:text-base xl:text-lg">Persistent pain and restricted mobility can affect your everyday activities, work and overall quality of life. At Sparsh Integrative Medical Centre, explore personalised pain management and rehabilitation options designed around your healthcare needs.</p>
          <div data-reveal data-reveal-delay="380" className="hero-highlights mb-5 max-w-[560px] overflow-hidden sm:max-w-[620px]">
            <div className="hero-highlights-track flex w-max items-center whitespace-nowrap">
              {[...highlights, ...highlights].map((item, index) => (
                <span key={`${item}-${index}`} className="mr-9 flex items-center gap-2.5 text-sm font-medium text-white/90 sm:mr-12 sm:text-[15px]">
                  <i aria-hidden="true" className="shrink-0 text-sm not-italic leading-none text-[var(--accent)]">★</i>
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div data-reveal data-reveal-delay="460" className="flex flex-wrap items-center gap-5 sm:gap-5"><a href="#appointment" className="pain-button px-6 py-4 text-sm font-semibold uppercase tracking-[.05em] sm:px-8"><span className="sm:hidden">Book Your Consultation</span><span className="hidden sm:inline">Book Your Pain Management Consultation</span></a><a href="#contact" className="flex items-center gap-3 mb-4"><span className="flex h-[50px] w-[50px] items-center justify-center rounded-full bg-white text-xl text-[var(--primary)]">☎</span><span><span className="block text-xs text-[var(--accent)] sm:text-sm">Have questions?</span><span className="block text-sm font-bold text-white sm:text-base">Speak to our healthcare team</span></span></a></div>
        </div>
      </div>

      <div data-reveal data-reveal-delay="280" className="absolute right-[8%] top-[10%] z-10 hidden h-[87%] w-[39%] overflow-hidden rounded-[50%] border-[3px] border-[var(--primary)] lg:block xl:right-[10%] xl:w-[35%] 2xl:right-[12%] 2xl:w-[33%]"><img src="/images/pain-management/pain-hero-1.webp" alt="Pain management rehabilitation specialist" className="h-full w-full object-cover" /></div>
    </section>
  );
}
