const steps = [
  {
    number: "01",
    title: "Connect",
    description: "Connect with our team.",
    icon: "/images/generic/rwj-icons-1.png",
  },
  {
    number: "02",
    title: "Discuss",
    description: "Discuss your wellness requirements.",
    icon: "/images/generic/rwj-icons-2.png",
  },
  {
    number: "03",
    title: "Understand",
    description: "Understand the recommended residential programme.",
    icon: "/images/generic/rwj-icons-3.png",
  },
  {
    number: "04",
    title: "Check In",
    description: "Check in to the wellness facility.",
    icon: "/images/generic/rwj-icons-4.png",
  },
  {
    number: "05",
    title: "Experience",
    description: "Experience personalised Ayurvedic care during your stay.",
    icon: "/images/generic/rwj-icons-5.png",
  },
];

function Ring() {
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full rotate-90 md:rotate-0" aria-hidden="true">
      <path d="M14.7 65.5A92 92 0 0 1 185.3 65.5" fill="none" stroke="var(--primary)" strokeWidth="13" />
      <path d="M185.3 134.5A92 92 0 0 1 14.7 134.5" fill="none" stroke="var(--primary)" strokeWidth="13" />
      <path d="M26 60A82 82 0 0 1 174 60" fill="none" stroke="var(--accent)" strokeWidth="4" opacity="0.7" />
      <path d="M174 140A82 82 0 0 1 26 140" fill="none" stroke="var(--accent)" strokeWidth="4" opacity="0.7" />
    </svg>
  );
}

export default function ProcessSteps() {
  return (
    <section id="how-it-works" className="w-full overflow-hidden bg-white px-5 py-[32px] md:py-[36px]">
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="flex flex-col items-center text-center">
          <h2 className="mt-[18px] max-w-[20em] font-serif text-[28px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--secondary)] sm:text-[32px] lg:text-[38px] xl:text-[44px]">
            Your Residential <span className="text-[var(--primary)]">Wellness Journey</span>
          </h2>
        </div>

        <ol className="mt-[48px] grid grid-cols-1 md:mt-[38px] md:grid-cols-5 md:px-4">
          {steps.map((step, i) => {
            const first = i === 0;
            const last = i === steps.length - 1;

            const road = first
              ? "top-[-16px] bottom-0 rounded-t-full md:-left-4 md:right-0 md:rounded-tr-none md:rounded-bl-full"
              : last
                ? "top-0 h-[140px] rounded-b-full md:left-0 md:-right-4 md:rounded-bl-none md:rounded-tr-full"
                : "top-0 bottom-0 md:left-0 md:right-0";

            return (
              <li
                key={step.number}
                className="relative grid grid-cols-[120px_1fr] items-start gap-x-6 pb-[44px] last:pb-0 md:flex md:flex-col md:items-center md:gap-x-0 md:pb-0 md:text-center"
              >
                <div
                  aria-hidden="true"
                  className={`absolute left-[60px] z-0 w-[20px] -translate-x-1/2 bg-[var(--secondary)] md:top-[140px] md:bottom-auto md:h-[22px] md:w-auto md:translate-x-0 ${road}`}
                >
                  <span className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-[repeating-linear-gradient(180deg,#fff_0_8px,transparent_8px_15px)] md:hidden" />
                  <span className="absolute inset-x-0 top-1/2 hidden h-[2px] -translate-y-1/2 bg-[repeating-linear-gradient(90deg,#fff_0_10px,transparent_10px_18px)] md:block" />
                </div>

                <div className="hidden h-[58px] flex-col items-center md:mb-[8px] md:flex">
                  <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-[var(--accent)]">
                    Step
                  </span>
                  <span className="text-[28px] font-bold leading-none text-[var(--primary)]">
                    {step.number}
                  </span>
                </div>

                <div className="relative z-10 h-[120px] w-[120px] md:h-[160px] md:w-[160px]">
                  <Ring />
                  <div className="absolute inset-[13%] flex items-center justify-center rounded-full bg-white shadow-[5px_8px_16px_rgba(23,19,19,0.22)]">
                    <div
                      className="flex h-[76%] w-[76%] items-center justify-center rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--primary)] shadow-[inset_-3px_-4px_8px_rgba(0,0,0,0.12)]"
                    >
                      <img src={step.icon} alt={`${step.title} icon`} className="h-[54%] w-[54%] object-contain" />
                    </div>
                  </div>
                </div>

                <div className="pt-[10px] md:mt-[22px] md:px-2 md:pt-0">
                  <span className="mb-[6px] block text-[12px] font-bold uppercase tracking-[0.18em] text-[var(--accent)] md:hidden">
                    Step {step.number}
                  </span>
                  <h3 className="font-serif text-[19px] font-bold leading-tight text-[var(--primary)] md:text-[20px]">
                    {step.title}
                  </h3>
                  <p className="mt-[8px] max-w-[220px] text-[13px] leading-[1.55] text-[var(--body)] md:mx-auto md:text-[14px]">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-[48px] flex justify-center md:mt-[30px]">
          <a href="#contact" className="rounded-full bg-[var(--primary)] px-[28px] py-[13px] text-[14px] font-bold text-white transition hover:bg-[var(--primary-dark)]">
            Book Your Wellness Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
