const IMG_BASE = "https://clinicmaster.dexignzone.com/tailwind/demo/fatloss";

const focusAreas = [
  {
    title: "Weight Management for Busy Professionals",
    items: [
      "Irregular eating patterns",
      "Sedentary work routines",
      "Limited physical activity",
      "Difficulty maintaining consistent lifestyle habits",
    ],
  },
  {
    title: "Lifestyle-Related Weight Concerns",
    items: [
      "Unbalanced dietary habits",
      "Inconsistent exercise routines",
      "Sleep and stress-related lifestyle challenges",
      "Difficulty maintaining long-term progress",
    ],
  },
  {
    title: "Personalised Health Goals",
    items: [
      "Improving overall fitness",
      "Developing healthier eating habits",
      "Building sustainable routines",
      "Monitoring progress over time",
    ],
  },
];

export default function AboutUs() {
  return (
    <section className="py-[30px] sm:py-10 md:py-[50px] xl:py-[70px] 2xl:py-[100px] bg-white overflow-hidden">
      <div className="container">
        <div className="row items-center">
          {/* Left - Images */}
          <div className="lg:w-1/2 w-full mb-[30px]">
            <div className="row">
              <div className="w-1/2">
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={`${IMG_BASE}/images/about/img3.webp`}
                    alt="About"
                    className="w-full object-cover"
                  />
                </div>
              </div>
              <div className="w-1/2">
                <div className="mb-5">
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src={`${IMG_BASE}/images/about/img4.webp`}
                      alt="About"
                      className="w-full object-cover"
                    />
                  </div>
                </div>
                <div className="p-[15px] sm:p-[25px] sm:pt-5 rounded-2xl bg-[var(--light-bg)] flex items-center justify-between">
                  <span className="text-3xl sm:text-4xl xl:text-6xl font-bold leading-[1.2] gradient-text">
                    10+
                  </span>
                  <h3 className="text-xs sm:text-lg xl:text-xl font-medium opacity-80 text-[var(--secondary)]">
                    Years <br /> Experienced
                  </h3>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="lg:w-1/2 w-full mb-[30px] self-center xl:!pl-12 lg:!pl-[30px]">
            <div className="mb-5 sm:mb-[30px]">
              <span className="subtitle-badge text-xs sm:text-sm">Understanding Your Weight Management Needs</span>
              <h2 className="text-2xl sm:text-[32px] lg:text-[38px] 2xl:text-[42px] font-bold capitalize leading-[1.3]">
                Every Weight Management Journey Is Different.
              </h2>
              <p className="text-sm sm:text-base xl:text-lg font-normal leading-[1.6] mt-3">
                Weight management requires an individualised approach. Factors
                such as dietary habits, physical activity, sleep, stress and
                underlying health conditions can influence an individual&apos;s
                weight.
                <br />
                <br />
                Our approach focuses on understanding these factors and
                identifying suitable lifestyle and wellness interventions.
              </p>
            </div>

            <a href="#" className="btn-gradient">
              Find the Right Weight Management Approach
            </a>
          </div>
        </div>

        <div className="mt-2 sm:mt-5">
          <div className="flex items-center gap-3 mb-4">
            <h3 className="text-xl font-bold text-[var(--secondary)] whitespace-nowrap">Common Areas of Focus</h3>
            <span className="h-px flex-1 bg-gradient-to-r from-[var(--primary)]/40 to-transparent" />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {focusAreas.map((area, index) => (
              <div key={area.title} className="rounded-2xl bg-[var(--light-bg)] p-5 h-full">
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: "var(--gradient-primary)" }}>
                    0{index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-base font-bold text-[var(--secondary)] mb-2">{area.title}</h4>
                    <ul>
                      {area.items.map((item) => (
                        <li key={item} className="pl-5 text-sm font-medium leading-6 relative text-[var(--secondary)]">
                          <svg className="absolute left-0 top-1.5 h-3 w-3 text-[var(--primary)]" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                            <path d="M8 0 9.9 6.1 16 8l-6.1 1.9L8 16l-1.9-6.1L0 8l6.1-1.9L8 0Z" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
