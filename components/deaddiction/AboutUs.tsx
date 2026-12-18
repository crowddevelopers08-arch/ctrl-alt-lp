const focusAreas = [
  {
    title: "A. Initial Assessment",
    items: [
      "Understand individual concerns and recovery needs.",
      "Review relevant medical history.",
      "Assess the need for specialist medical care.",
    ],
  },
  {
    title: "B. Professional Recovery Guidance",
    items: [
      "Discuss available treatment options.",
      "Understand individual recovery requirements.",
      "Develop an appropriate care pathway.",
    ],
  },
  {
    title: "C. Continued Recovery Support",
    items: [
      "Follow-up consultations, where available.",
      "Recovery progress reviews.",
      "Family guidance, where available.",
    ],
  },
];

export default function AboutUs() {
  return (
    <section id="about" className="relative overflow-hidden bg-[var(--light-bg)] py-[30px] sm:py-10 md:py-[50px] xl:py-[70px] 2xl:py-[100px] max-sm:px-5">
      <div className="pointer-events-none absolute -left-28 top-10 h-72 w-72 rounded-full bg-[var(--primary)]/10" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full border-[48px] border-[var(--accent)]/25" />
      <div className="container relative">
        <div className="row items-center max-md:!flex max-md:!flex-col max-md:!flex-nowrap max-md:!items-stretch">
          <div data-reveal data-reveal-delay="200" className="lg:w-1/2 w-full mb-[30px] max-md:!w-full max-md:!order-3 max-md:!mb-6">
            <div className="row">
              <div className="w-1/2">
                <div className="relative aspect-[53/100] overflow-hidden rounded-2xl">
                  <img
                    src="/images/ctrl-alt-images.avif"
                    alt="About"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="w-1/2">
                <div className="mb-5">
                  <div className="relative aspect-[5/7] overflow-hidden rounded-2xl">
                    <img
                      src="/images/ctrl-alt-images-1.avif"
                      alt="About"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="aspect-[2.45] p-[15px] sm:p-[25px] sm:pt-5 rounded-2xl bg-[var(--light-bg)] flex items-center justify-between">
                  <span className="text-3xl sm:text-4xl xl:text-6xl font-bold leading-[1.2] gradient-text">
                    One
                  </span>
                  <h3 className="text-xs sm:text-lg xl:text-xl font-medium opacity-80 text-[var(--secondary)]">
                    Step <br /> Forward
                  </h3>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full mb-[30px] self-center xl:!pl-12 lg:!pl-[30px] max-md:!contents">
            <div className="mb-5 sm:mb-[30px] max-md:!contents">
              <span data-reveal data-reveal-delay="0" className="subtitle-badge text-xs sm:text-sm max-md:!order-1 max-md:!self-start max-md:!mb-3">
                Alcohol De-addiction Support
              </span>
              <h2 data-reveal data-reveal-delay="100" className="text-2xl sm:text-[32px] lg:text-[38px] 2xl:text-[42px] font-bold capitalize leading-[1.3] max-md:!order-2 max-md:!mb-5">
                Take the First Step Towards an Alcohol-Free Life.
              </h2>
              <p data-reveal data-reveal-delay="300" className="text-sm sm:text-base xl:text-lg font-normal leading-[1.6] mt-3 max-md:!order-4 max-md:!mt-0 max-md:!mb-5">
                Alcohol dependency can affect physical health, relationships and
                everyday responsibilities. Seeking professional support can help
                individuals understand their condition and explore appropriate
                treatment and recovery options.
                <br />
                <br />
                At Sparsh, enquire about the available alcohol de-addiction
                support services and the appropriate next steps for recovery.
              </p>
            </div>

            <a
              data-reveal data-reveal-delay="400"
              href="#callback"
              className="deaddiction-button max-md:!order-5 max-md:!w-full max-md:!justify-center max-md:!text-center max-md:!mb-6"
            >
              <span className="hidden sm:inline">Request a Confidential Consultation</span>
              <span className="sm:hidden">Request a Consultation</span>
            </a>
          </div>
        </div>

        <div data-reveal data-reveal-delay="0" className="mt-2 sm:mt-5">
          <div className="flex items-center gap-3 mb-4">
            <h3 className="text-xl font-bold text-[var(--secondary)] whitespace-nowrap">Key Programme Focus Areas</h3>
            <span className="h-px flex-1 bg-gradient-to-r from-[var(--primary)]/40 to-transparent" />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {focusAreas.map((area, index) => (
              <div key={area.title} className="rounded-2xl bg-white p-5 h-full">
                <div className="flex items-center gap-3 mb-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: "var(--gradient-primary)" }}>
                    0{index + 1}
                  </span>
                  <h4 className="text-base font-bold text-[var(--secondary)] m-0">{area.title}</h4>
                </div>
                <ul>
                  {area.items.map((item) => (
                    <li key={item} className="pl-5 text-sm font-medium leading-7 relative text-[var(--secondary)]">
                      <svg className="absolute left-0 top-2 h-3 w-3 text-[var(--primary)]" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                        <path d="M8 0 9.9 6.1 16 8l-6.1 1.9L8 16l-1.9-6.1L0 8l6.1-1.9L8 0Z" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
