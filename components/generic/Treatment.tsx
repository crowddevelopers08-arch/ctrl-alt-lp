const steps = [
  {
    step: "01",
    label: "Connect with Our Team",
    image: "https://res.cloudinary.com/lb2my6df/image/upload/v1791027119/Body-Detox.png",
    className: "md:col-start-1 md:row-start-1",
  },
  {
    step: "02",
    label: "Discuss Your Wellness Requirements",
    image: "https://res.cloudinary.com/lb2my6df/image/upload/v1791027123/Pain-Relief.png",
    className: "md:col-start-1 md:row-start-2",
  },
  {
    step: "03",
    label: "Understand the Recommended Residential Programme",
    image: "https://res.cloudinary.com/lb2my6df/image/upload/v1791027123/Muscle-Relaxation.png",
    className: "md:col-start-2 md:row-span-2 md:row-start-1",
    large: true,
  },
  {
    step: "04",
    label: "Check in to the Wellness Facility",
    image: "https://res.cloudinary.com/lb2my6df/image/upload/v1791027122/Joint-Mobility-Improvement.png",
    className: "md:col-start-3 md:row-start-1",
  },
  {
    step: "05",
    label: "Experience Personalised Ayurvedic Care During Your Stay",
    image: "https://res.cloudinary.com/lb2my6df/image/upload/v1791027116/Ayurvedic-Therapies.avif",
    className: "md:col-start-3 md:row-start-2",
  },
];

export default function NumbersSpeak() {
  return (
    <section id="treatment" className="px-4 py-8 sm:px-6 lg:py-14">
      <div className="mx-auto max-w-[1232px]">
        <div className="mb-7 text-center md:mb-10">
          <h2 className="font-serif text-[28px] font-bold leading-[1.12] tracking-[-0.02em] text-[var(--secondary)] sm:text-[38px] lg:text-[44px]">
            Your Residential Wellness Journey
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3 md:grid-cols-[1fr_1fr_1fr] md:grid-rows-[304px_350px] md:gap-x-5 md:gap-y-3">
          {steps.map((item) => (
            <article
              key={item.label}
              className={`relative min-h-[180px] overflow-hidden rounded-tl-[22px] bg-cover bg-center shadow-sm sm:min-h-[240px] sm:rounded-tl-[28px] md:min-h-[300px] ${
                item.large ? "md:min-h-0" : ""
              } ${item.className}`}
              style={{ backgroundImage: `url(${item.image})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black/78 via-black/34 to-black/5" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/28 via-transparent to-black/4" />

              <div className="relative z-10 flex min-h-[180px] flex-col justify-end p-4 text-white sm:min-h-[240px] sm:p-5 md:min-h-0 md:p-6">
                <div className="font-serif text-[32px] font-bold leading-[1.12] tracking-[-0.03em] text-[var(--accent)] sm:text-[40px]">
                  {item.step}
                </div>
                <div className="mt-3 text-[15px] font-semibold leading-tight tracking-[-0.02em] sm:mt-4 sm:text-[18px]">
                  {item.label}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
