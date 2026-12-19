"use client";

import { useState, useEffect } from "react";

const heroSlides = [
  { src: "/images/generic/bann-1.jpg", label: "Stay" },
  { src: "/images/generic/ayurvedic-treatment.jpg", label: "Relax" },
  { src: "/images/generic/bann-2.png", label: "Heal" },
];

const teamMembers = [
  "/images/ctrl-doctor-1.jpeg",
  "/images/ctrl-doctor-2.jpeg",
  "/images/ctrl-doctor-3.jpeg",
  "/images/weight-management-consultation-real.jpg",
];

export default function RahayuHero() {
  const [active, setActive] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => setActive((p) => (p + 1) % heroSlides.length), 3000);
    return () => clearInterval(timer);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const fd = new FormData(e.currentTarget);
    try {
      await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formName: "sparsh-wellness-leads",
          source: "ctrl-alt-heal-sparsh",
          name: fd.get("fullName"),
          phone: fd.get("mobile"),
          concern: fd.get("problem"),
          city: fd.get("city"),
          pageUrl: window.location.href,
        }),
      });
      window.location.href = "/thank-you";
    } catch {
      alert("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen border-y border-[var(--secondary)] bg-[var(--light-bg)] px-4 pb-[1px] text-[var(--secondary)] sm:px-[30px]">
      <header className="mx-auto flex h-[72px] max-w-[1840px] items-center justify-between sm:h-[96px]">
        <a
          href="#home"
          className="flex items-center gap-2.5"
          aria-label="Ctrl Alt Heal home"
        >
          <img
            src="/logo-ctrl.jpeg"
            alt="Ctrl Alt Heal"
            className="h-[48px] w-[48px] rounded-[12px] bg-white object-contain p-0.5 sm:h-[62px] sm:w-[62px] sm:rounded-[15px]"
          />
          <span className="text-[18px] font-extrabold leading-[.9] tracking-[-.065em] text-[var(--secondary)] sm:text-[26px]">
            CTRL ALT
            <br />
            <span className="text-[var(--primary)]">HEAL</span>
          </span>
        </a>

        <nav className="hidden items-center gap-[45px] text-[13px] font-medium tracking-[.025em] lg:flex">
          <a className="text-[var(--primary)]" href="#home">
            HOME
          </a>
          <a href="#treatment">TREATMENTS</a>
          <a href="#about">ABOUT</a>
          <a href="#how-it-works">PROCESS</a>
          <a href="#faq">FAQ</a>
        </nav>

        <a
          href="#contact"
          className="rounded-full bg-[var(--primary)] px-[16px] py-[10px] text-[13px] font-bold text-white transition hover:bg-[var(--primary-dark)] sm:px-[23px] sm:py-[12px] sm:text-[15px]"
        >
          Contact Us
        </a>
      </header>

      <section
        id="home"
        className="relative mx-auto grid max-w-[1840px] overflow-hidden rounded-tl-[16px] rounded-br-[16px] rounded-tr-[80px] bg-[var(--secondary)] sm:rounded-tl-[21px] sm:rounded-br-[21px] sm:rounded-tr-[190px] lg:grid-cols-[49.4%_50.6%] lg:items-center"
      >
        <img
          src="/images/generic/ayurvedic-herbs.jpg"
          alt="Traditional Ayurvedic herbs"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-35 saturate-[.65]"
        />
        <div className="absolute inset-0 bg-[var(--secondary)]/75" />

        {/* Mobile: label+paragraph shown FIRST (order-1), hidden on lg */}
        <div className="relative z-10 order-1 animate-[slideUp_0.8s_ease-out_both] px-4 pt-8 sm:px-[61px] sm:pt-[50px] lg:hidden">
          <p className="font-serif text-[12px] font-bold uppercase tracking-[.02em] text-[var(--accent)] sm:text-[14px]">
            Experience Ayurvedic Wellness with a Comfortable Residential Stay
          </p>
          <p className="mt-2 max-w-[520px] text-[12px] font-medium leading-[1.7] text-white/90 sm:mt-3 sm:text-[14px]">
            Discover traditional Ayurvedic wellness practices in a peaceful
            residential environment. At Sparsh, experience personalised care,
            comfortable accommodation and a wellness-focused stay designed
            around your individual requirements.
          </p>
        </div>

        {/* Image slideshow: order-2 on mobile, order-1 on lg (left column) */}
        <div className="relative z-10 order-2 flex flex-col animate-[slideLeft_0.9s_ease-out_both] px-4 py-5 sm:px-[61px] sm:py-[50px] lg:order-1 lg:py-[50px]">
          <div className="relative h-[220px] w-full overflow-hidden rounded-tl-[14px] rounded-br-[14px] rounded-tr-[60px] sm:h-[360px] sm:rounded-tl-[20px] sm:rounded-br-[20px] sm:rounded-tr-[145px] lg:h-[400px]">
            {heroSlides.map((slide, i) => (
              <img
                key={slide.label}
                src={slide.src}
                alt={slide.label}
                className={`absolute inset-0 h-full w-full object-cover object-[45%_center] transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`}
              />
            ))}
            <div className="absolute inset-0 bg-[#6b351d]/10" />

            <div className="absolute bottom-5 left-5 flex items-center gap-3 sm:bottom-7 sm:left-7">
              {heroSlides.map((slide, i) => (
                <button
                  key={slide.label}
                  onClick={() => setActive(i)}
                  className={`flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[.08em] transition-all ${i === active ? "text-[var(--accent)]" : "text-white/50 hover:text-white/80"}`}
                >
                  <span className={`inline-block h-1.5 w-1.5 rounded-full transition-all ${i === active ? "scale-125 bg-[var(--accent)]" : "bg-white/40"}`} />
                  {slide.label}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop only: label+paragraph below image */}
          <div className="mt-5 hidden lg:block">
            <p className="font-serif text-[14px] font-bold uppercase tracking-[.02em] text-[var(--accent)]">
              Experience Ayurvedic Wellness with a Comfortable Residential Stay
            </p>
            <p className="mt-3 max-w-[520px] text-[14px] font-medium leading-[1.7] text-white/90">
              Discover traditional Ayurvedic wellness practices in a peaceful
              residential environment. At Sparsh, experience personalised care,
              comfortable accommodation and a wellness-focused stay designed
              around your individual requirements.
            </p>
          </div>
        </div>

        {/* Title + Form: order-3 on mobile, order-2 on lg (right column) */}
        <div className="relative z-10 order-3 flex min-w-0 flex-col justify-center animate-[slideRight_0.9s_ease-out_0.2s_both] px-4 py-6 sm:px-14 sm:py-[50px] lg:order-2 lg:px-[45px] xl:px-[62px]">
          <h1 className="mb-4 max-w-[600px] font-serif text-[26px] leading-[1.1] tracking-[-.035em] text-white sm:mb-6 sm:text-[40px] xl:text-[46px]">
            A Holistic Approach Towards Pain Management Through{" "}
            <span className="relative inline-block text-[var(--accent)]">
              Ayurveda .
              <svg
                className="absolute -bottom-1 left-0 w-full"
                viewBox="0 0 200 8"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 7 C50 0, 150 0, 200 7"
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2"
                />
              </svg>
            </span>
          </h1>

          <form
            id="contact"
            className="max-w-[700px] rounded-tl-[14px] rounded-br-[14px] rounded-tr-[36px] border border-white/25 bg-white/[.09] p-4 backdrop-blur-sm sm:rounded-tl-[18px] sm:rounded-br-[18px] sm:rounded-tr-[52px] sm:p-6"
            onSubmit={handleSubmit}
          >
                <div className="mb-4 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <p className="font-serif text-[18px] leading-tight text-white sm:text-[21px]">
                      Book Your Consultation
                    </p>
                    <p className="mt-1 text-[11px] leading-5 text-white/75 sm:text-[12px]">
                      Explore our Ayurvedic wellness programmes with residential and
                      non-residential options.
                    </p>
                  </div>
                  <span className="mt-2 shrink-0 text-[11px] font-bold uppercase tracking-[.08em] text-[var(--accent)] sm:mt-0">
                    Stay, Relax &amp; Heal
                  </span>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block text-[11px] font-semibold text-white">
                    Full Name <span className="text-[var(--accent)]">*</span>
                    <input
                      required
                      name="fullName"
                      type="text"
                      placeholder="Enter your name"
                      className="mt-1.5 block w-full rounded-md border border-white/25 bg-white/10 px-3 py-2.5 text-[13px] text-white outline-none placeholder:text-white/55 focus:border-[var(--accent)]"
                    />
                  </label>
                  <label className="block text-[11px] font-semibold text-white">
                    Mobile Number <span className="text-[var(--accent)]">*</span>
                    <input
                      required
                      name="mobile"
                      type="tel"
                      placeholder="Enter mobile number"
                      className="mt-1.5 block w-full rounded-md border border-white/25 bg-white/10 px-3 py-2.5 text-[13px] text-white outline-none placeholder:text-white/55 focus:border-[var(--accent)]"
                    />
                  </label>
                  <label className="block text-[11px] font-semibold text-white">
                    What problem are you facing?
                    <input
                      name="problem"
                      type="text"
                      placeholder="Tell us briefly"
                      className="mt-1.5 block w-full rounded-md border border-white/25 bg-white/10 px-3 py-2.5 text-[13px] text-white outline-none placeholder:text-white/55 focus:border-[var(--accent)]"
                    />
                  </label>
                  <label className="block text-[11px] font-semibold text-white">
                    City
                    <input
                      name="city"
                      type="text"
                      placeholder="Your city"
                      className="mt-1.5 block w-full rounded-md border border-white/25 bg-white/10 px-3 py-2.5 text-[13px] text-white outline-none placeholder:text-white/55 focus:border-[var(--accent)]"
                    />
                  </label>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="mt-4 rounded-full bg-[var(--primary)] px-6 py-2.5 text-[12px] font-bold tracking-[.02em] text-white transition hover:bg-[var(--primary-dark)] disabled:opacity-60"
                >
                  {submitting ? "SUBMITTING..." : "ENQUIRE NOW"}
                </button>
          </form>
        </div>

        <a href="#video" aria-label="Play Ayurveda video" className="hidden">
          <img
            src="/images/generic/ayurvedic-herbs.jpg"
            alt="Traditional Ayurvedic herbs and remedies"
            className="h-full w-full object-cover object-[53%_center] transition duration-300 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-black/10" />
          <span className="absolute left-1/2 top-1/2 grid h-[66px] w-[66px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-[var(--primary)] text-white">
            <svg
              viewBox="0 0 24 24"
              className="ml-1 h-8 w-8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M8 5.5v13l10-6.5-10-6.5Z" />
            </svg>
          </span>
        </a>
      </section>
    </main>
  );
}
