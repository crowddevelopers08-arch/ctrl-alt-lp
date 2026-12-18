"use client";

import { FormEvent, useState } from "react";

const highlights = [
  "Confidential Initial Enquiry",
  "Individual Recovery Assessment",
  "Professional Guidance",
  "Personalised Recovery Planning",
  "Continued Support and Follow-Up, Where Available",
];
const navLinks = ["Home","Recovery Support", "Programmes", "Contact"];

export default function HeroSection() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const form = new FormData(event.currentTarget);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formName: "deaddiction-leads",
          source: "deaddiction form",
          name: form.get("name"),
          phone: form.get("phone"),
          challenge: form.get("challenge") || "Not specified",
          preferredTime: form.get("preferredTime"),
          pageUrl: window.location.href,
        }),
      });

      if (!response.ok) throw new Error("Unable to submit enquiry");
      window.location.assign("/deaddiction/thank-you");
    } catch {
      setIsSubmitting(false);
      window.alert("Unable to submit your enquiry right now. Please try again.");
    }
  };

  return (
    <section className="relative overflow-hidden bg-[var(--light-bg)] pb-10 text-[var(--heading-color)] lg:pb-16">
      <div className="pointer-events-none absolute -left-28 top-32 h-96 w-96 rounded-full bg-[var(--primary)]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-28 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[var(--accent)]/25 blur-3xl" />
      <header className="relative z-30 mx-auto flex h-[72px] max-w-[1440px] items-center justify-between px-4 sm:h-[96px] sm:px-8 xl:px-0">
        <a
          href="#"
          className="flex items-center gap-2.5 sm:gap-3"
          aria-label="Ctrl Alt Heal Sparsh home"
        >
          <img
            src="/logo-ctrl.jpeg"
            alt="Ctrl Alt Heal Sparsh"
            className="h-11 w-11 rounded-xl border border-[var(--primary)]/15 bg-white object-contain p-1 shadow-sm sm:h-[58px] sm:w-[58px]"
          />
          <span>
            <b className="block text-[18px] tracking-[-.04em] sm:text-[22px]">
              SPARSH
            </b>
            <small className="block text-[8px] uppercase tracking-[.14em] text-[var(--body-color)] sm:text-[9px]">
              Recovery Support
            </small>
          </span>
        </a>
        <nav className="hidden lg:block">
          <ul className="flex items-center gap-8 xl:gap-10">
            {navLinks.map((label, index) => (
              <li key={label}>
                <a
                  href={
                    index ? `#${label.toLowerCase().replaceAll(" ", "-")}` : "#"
                  }
                  className={`text-[13px] font-bold uppercase tracking-[.08em] transition hover:text-[var(--primary)] ${index === 0 ? "text-[var(--primary)]" : "text-[var(--heading-color)]"}`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#callback"
          className="deaddiction-button hidden lg:inline-flex"
        >
          Speak to Our Care Team
        </a>
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          className="grid gap-1.5 p-2 lg:hidden"
        >
          <i className="h-0.5 w-7 bg-[var(--heading-color)]" />
          <i className="h-0.5 w-5 bg-[var(--heading-color)]" />
          <i className="h-0.5 w-7 bg-[var(--heading-color)]" />
        </button>
      </header>
      {menuOpen && (
        <nav className="relative z-40 border-y border-[var(--primary)]/10 bg-white px-6 py-3 shadow-lg lg:hidden">
          <ul>
            {navLinks.map((label, index) => (
              <li key={label}>
                <a
                  href={
                    index ? `#${label.toLowerCase().replaceAll(" ", "-")}` : "#"
                  }
                  onClick={() => setMenuOpen(false)}
                  className="block border-b border-black/5 py-3 text-sm font-bold uppercase"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 sm:px-8 xl:px-0">
        <div className="grid w-full min-w-0 overflow-hidden rounded-[22px] border border-[var(--primary)]/10 bg-white shadow-[0_22px_60px_rgba(255,81,82,.12)] sm:rounded-[28px] lg:min-h-[600px] lg:grid-cols-[minmax(0,1.12fr)_minmax(0,.88fr)] lg:rounded-[36px]">
          <div className="relative min-w-0 px-5 py-8 sm:px-10 sm:py-16 lg:px-12 lg:py-12 xl:px-14">
            <span className="inline-flex rounded-full bg-[var(--primary)]/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[.14em] text-[var(--primary)] sm:px-4 sm:py-2 sm:text-[11px] sm:tracking-[.16em]">
              De-addiction &amp; Recovery Care
            </span>
            <h1 className="mt-4 max-w-[700px] break-words text-[34px] font-extrabold leading-[1.06] tracking-[-.055em] text-[var(--heading-color)] sm:text-[50px] lg:text-[54px] xl:text-[60px]">
              A New Beginning Starts With One Step Towards{" "}
              <span className="text-[var(--primary)]">Recovery.</span>
            </h1>
            <p className="mt-4 max-w-[680px] text-[14px] leading-[1.65] text-[var(--body-color)] sm:text-[15px]">
              Overcoming addiction can be challenging, but seeking professional
              support is an important first step.
            </p>
            <p className="mt-2 max-w-[680px] text-[14px] leading-[1.65] text-[var(--body-color)] sm:text-[15px]">
              At Sparsh Integrative Medical Centre, enquire about available
              de-addiction and recovery support programmes designed around
              individual needs, with a focus on professional guidance and
              continued care.
            </p>
            <div
              className="hero-highlights mt-5 max-w-[760px] overflow-hidden"
              aria-label="Recovery support highlights"
            >
              <div className="hero-highlights-track flex w-max items-center whitespace-nowrap">
                {[...highlights, ...highlights].map((item, index) => (
                  <span
                    key={`${item}-${index}`}
                    className="mr-9 flex items-center gap-2 text-[12px] font-semibold text-[var(--heading-color)] sm:mr-12 sm:text-[13px]"
                  >
                    <i className="not-italic text-[var(--primary)]">★</i>
                    {item}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
              <a href="#callback" className="deaddiction-button">
                Speak to Our Care Team
              </a>
              <a href="#callback" className="deaddiction-button">
                Request a Confidential Callback
              </a>
            </div>
          </div>
          <div className="relative min-h-0 min-w-0 bg-[var(--secondary)] p-4 sm:p-8 lg:min-h-0 lg:p-7">
            <img
              src="/images/weight-management-consultation-real-v2.jpg"
              alt="Professional recovery support consultation"
              className="absolute inset-0 h-full w-full object-cover object-[66%_center] opacity-75"
            />
            <div className="absolute inset-0 bg-[var(--secondary)]/55" />
            <form
              id="callback"
              onSubmit={submit}
              className="relative mx-auto w-full max-w-[400px] rounded-[16px] bg-white p-4 shadow-[0_20px_45px_rgba(0,0,0,.28)] sm:rounded-[20px] sm:p-6"
            >
              <p className="text-[10px] font-bold uppercase tracking-[.15em] text-[var(--primary)]">
                Confidential support
              </p>
              <h2 className="mt-1 text-[21px] font-extrabold leading-tight tracking-[-.035em] text-[var(--heading-color)] sm:text-[23px]">
                Request a confidential callback.
              </h2>
              <p className="mt-2 text-[13px] leading-relaxed text-[var(--body-color)]">
                Our care team will contact you with sensitivity and respect.
              </p>
              <div className="mt-4 grid min-w-0 gap-2.5">
                <input
                  name="name"
                  required
                  aria-label="Full Name"
                  placeholder="Full Name"
                  className="h-10 min-w-0 rounded-[10px] border border-[var(--primary)]/15 px-4 text-sm outline-none placeholder:text-[var(--body-color)] focus:border-[var(--primary)] sm:h-11"
                />
                <input
                  name="phone"
                  required
                  type="tel"
                  aria-label="Mobile Number"
                  placeholder="Mobile Number"
                  className="h-10 min-w-0 rounded-[10px] border border-[var(--primary)]/15 px-4 text-sm outline-none placeholder:text-[var(--body-color)] focus:border-[var(--primary)] sm:h-11"
                />
                <input
                  name="challenge"
                  aria-label="Addiction to recover from"
                  placeholder="Which addiction would you like to recover from?"
                  className="h-10 min-w-0 rounded-[10px] border border-[var(--primary)]/15 px-4 text-sm outline-none placeholder:text-[var(--body-color)] focus:border-[var(--primary)] sm:h-11"
                />
                <select
                  name="preferredTime"
                  required
                  aria-label="Preferred Contact Time"
                  defaultValue=""
                  className="h-10 min-w-0 rounded-[10px] border border-[var(--primary)]/15 bg-white px-4 text-sm text-[var(--body-color)] outline-none focus:border-[var(--primary)] sm:h-11"
                >
                  <option value="" disabled>
                    Preferred Contact Time
                  </option>
                  <option>Morning</option>
                  <option>Afternoon</option>
                  <option>Evening</option>
                </select>
              </div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-4 w-full rounded-full bg-[var(--primary)] py-3 text-sm font-bold text-white transition hover:bg-[var(--primary-dark)] disabled:opacity-60 sm:py-3.5"
              >
                {isSubmitting ? "Submitting..." : "Request a Consultation"}
              </button>
              <p className="mt-2 text-center text-[10px] leading-relaxed text-[var(--body-color)]">
                Your information is handled privately and with care.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
