const steps = [
  {
    number: "01",
    title: "Reach Out",
    description: "Individuals or family members can submit a confidential enquiry to understand available services.",
    color: "#FF5152",
    light: "#FF8A8B",
    icon: "/images/ctrl-icons-1.png",
  },
  {
    number: "02",
    title: "Initial Assessment",
    description: "The healthcare team evaluates the individual's requirements and determines the appropriate consultation pathway.",
    color: "#FF7A5C",
    light: "#FFB09A",
    icon: "/images/ctrl-icons-2.png",
  },
  {
    number: "03",
    title: "Personalised Care Planning",
    description: "A suitable treatment and recovery plan is discussed with the relevant healthcare professionals.",
    color: "#FF9B66",
    light: "#FFCA99",
    icon: "/images/ctrl-icons-3.png",
  },
  {
    number: "04",
    title: "Continued Support",
    description: "Follow-up consultations and recovery support are provided according to the programme and clinical requirements.",
    color: "#FFB266",
    light: "#FFD4A3",
    icon: "/images/ctrl-icons-4.png",
  },
];

function Ring({ color, light }: { color: string; light: string }) {
  return (
    <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full rotate-90 md:rotate-0" aria-hidden="true">
      <path d="M14.7 65.5A92 92 0 0 1 185.3 65.5" fill="none" stroke={color} strokeWidth="13" />
      <path d="M185.3 134.5A92 92 0 0 1 14.7 134.5" fill="none" stroke={color} strokeWidth="13" />
      <path d="M26 60A82 82 0 0 1 174 60" fill="none" stroke={light} strokeWidth="4" opacity="0.7" />
      <path d="M174 140A82 82 0 0 1 26 140" fill="none" stroke={light} strokeWidth="4" opacity="0.7" />
    </svg>
  );
}

export default function ProcessSteps() {
  return (
    <section id="how-it-works" className="w-full overflow-hidden bg-white px-5 py-[32px] font-sans md:py-[26px]">
      <div className="mx-auto w-full max-w-[1280px]">
        {/* Heading */}
        <div className="flex flex-col items-center text-center">
          <span data-reveal data-reveal-delay="0" className="subtitle-badge text-xs sm:text-sm">Our De-addiction Support Approach</span>
          <h2 data-reveal data-reveal-delay="100" className="mt-[18px] sm:mt-[10px] max-w-[20em] text-2xl sm:text-[32px] lg:text-[38px] 2xl:text-5xl font-bold leading-[1.1] tracking-[-0.02em]">
            A Structured Approach to <span className="gradient-texts">Understanding and Supporting Recovery.</span>
          </h2>
        </div>

        {/* Steps */}
        <ol data-reveal data-reveal-delay="200" className="mt-[48px] grid grid-cols-1 md:mt-[38px] md:grid-cols-4 md:px-8">
          {steps.map((step, i) => {
            const first = i === 0;
            const last = i === steps.length - 1;

            const road = first
              ? "top-[-16px] bottom-0 rounded-t-full md:-left-8 md:right-0 md:rounded-tr-none md:rounded-bl-full"
              : last
                ? "top-0 h-[140px] rounded-b-full md:left-0 md:-right-8 md:rounded-bl-none md:rounded-tr-full"
                : "top-0 bottom-0 md:left-0 md:right-0";

            return (
              <li
                key={step.number}
                className="relative grid grid-cols-[120px_1fr] items-start gap-x-6 pb-[44px] last:pb-0 md:flex md:flex-col md:items-center md:gap-x-0 md:pb-0 md:text-center"
              >
                {/* Road segment */}
                <div
                  aria-hidden="true"
                  className={`absolute left-[60px] z-0 w-[20px] -translate-x-1/2 bg-[var(--secondary)] md:top-[140px] md:bottom-auto md:h-[22px] md:w-auto md:translate-x-0 ${road}`}
                >
                  <span className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-[repeating-linear-gradient(180deg,#fff_0_8px,transparent_8px_15px)] md:hidden" />
                  <span className="absolute inset-x-0 top-1/2 hidden h-[2px] -translate-y-1/2 bg-[repeating-linear-gradient(90deg,#fff_0_10px,transparent_10px_18px)] md:block" />
                </div>

                {/* Step label (desktop) */}
                <div className="hidden h-[58px] flex-col items-center md:mb-[8px] md:flex">
                  <span className="text-[12px] font-bold uppercase tracking-[0.18em]" style={{ color: step.color }}>
                    Stage
                  </span>
                  <span className="text-[28px] font-bold leading-none" style={{ color: step.color }}>
                    {step.number}
                  </span>
                </div>

                {/* Circle */}
                <div className="relative z-10 h-[120px] w-[120px] md:h-[170px] md:w-[170px]">
                  <Ring color={step.color} light={step.light} />
                  <div className="absolute inset-[13%] flex items-center justify-center rounded-full bg-white shadow-[5px_8px_16px_rgba(23,19,19,0.22)]">
                    <div
                      className="flex h-[76%] w-[76%] items-center justify-center rounded-full shadow-[inset_-3px_-4px_8px_rgba(0,0,0,0.12)]"
                      style={{ background: `linear-gradient(145deg, ${step.light} 0%, ${step.color} 70%)` }}
                    >
                      <img src={step.icon} alt={`${step.title} icon`} className="h-[54%] w-[54%] object-contain" />
                    </div>
                  </div>
                </div>

                {/* Text */}
                <div className="pt-[10px] md:mt-[22px] md:px-3 md:pt-0">
                  <span className="mb-[6px] block text-[12px] font-bold uppercase tracking-[0.18em] md:hidden" style={{ color: step.color }}>
                    Stage {step.number}
                  </span>
                  <h3 className="text-[19px] font-bold leading-tight md:text-[20px]" style={{ color: step.color }}>
                    {step.title}
                  </h3>
                  <p className="mt-[8px] max-w-[250px] text-[14px] leading-[1.55] text-[var(--body)] md:mx-auto md:text-[15px]">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        {/* CTA */}
        <div data-reveal data-reveal-delay="300" className="mt-[48px] flex justify-center md:mt-[30px]">
          <a href="#callback" className="deaddiction-button">
            <span className="hidden sm:inline">Speak to Our Recovery Support Team</span>
            <span className="sm:hidden">Speak to Our Team</span>
          </a>
        </div>
      </div>
    </section>
  );
}
