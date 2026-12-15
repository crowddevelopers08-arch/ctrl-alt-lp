const services = [
  { title: "Individualised Pain Assessment", image: "/images/pain-management/Knee-Assessment.jpg" },
  { title: "Personalised Treatment Recommendations", image: "/images/pain-management/Personalised.jpg" },
  { title: "Rehabilitation & Mobility Support", image: "/images/pain-management/rehabilitation.jpg" },
  { title: "Integrative Healthcare Approach", image: "/images/pain-management/Integrative-Healthcare-Approach.jpg" },
  { title: "Individual Care Planning", image: "/images/pain-management/Individual-Care-Planning.jpg" },
  { title: "Follow-Up & Progress Assessment", image: "/images/pain-management/Post-Stroke-Rehabilitation.jpg" },
];

export default function RecoveryServices() {
  return (
    <section className="relative overflow-hidden bg-[var(--light-bg)] py-8 sm:py-12 lg:py-10">
      <div className="pointer-events-none absolute -left-20 top-12 h-64 w-64 rounded-full border-[28px] border-[var(--primary)]/10" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full border-[28px] border-[var(--accent)]/20" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true"><svg viewBox="0 0 1440 700" className="h-full w-full fill-none stroke-[var(--primary)]" strokeWidth="1.5"><path d="M0 92h270l70 70h300l90-90h300l92 92h328M0 540h170l75-75h270l90 90h300l80-80h455" /></svg></div>
      <div className="relative mx-auto mb-6 max-w-[760px] px-5 text-center sm:mb-8 sm:px-6 lg:mb-8">
        <h2 className="text-[22px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--heading-color)] sm:text-[28px] lg:text-[36px] xl:text-[44px]">A Personalised Approach to Pain Management and Rehabilitation.</h2>
      </div>
      <div className="relative mx-auto h-[320px] max-w-[1920px] sm:h-[390px] lg:h-[410px]">
        <div className="recovery-marquee-track flex w-max gap-4 sm:gap-5" aria-label="Pain management services">
          {[...services, ...services].map((service, index) => (
            <article
              key={`${service.title}-${index}`}
              className={`w-[190px] shrink-0 overflow-hidden rounded-[6px] border border-black/[0.08] bg-white sm:w-[250px] lg:w-[280px] ${index % 2 === 0 ? "mt-0" : "mt-6 sm:mt-10"}`}
            >
              <img src={service.image} alt={service.title} className="h-[180px] w-full object-cover sm:h-[235px] lg:h-[260px]" />
              <div className="flex h-[54px] items-center justify-center px-3 text-center sm:h-[66px] sm:px-4">
                <h2 className="font-serif text-[14px] leading-tight text-[#171313] sm:text-[18px] lg:text-[20px]">{service.title}</h2>
              </div>
            </article>
          ))}
        </div>

        <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 justify-center gap-3 sm:gap-4" aria-hidden="true">
          <span className="flex h-4 w-4 items-center justify-center border-2 border-[#e48e6b] sm:h-5 sm:w-5"><span className="h-1.5 w-1.5 bg-[var(--light-bg)] sm:h-2 sm:w-2" /></span>
          {Array.from({ length: 6 }, (_, index) => <span key={index} className="mt-0.5 h-2 w-2 bg-[#15111d] sm:mt-1 sm:h-2.5 sm:w-2.5" />)}
        </div>
      </div>
    </section>
  );
}
