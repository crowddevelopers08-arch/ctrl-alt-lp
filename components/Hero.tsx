const IMG_BASE = "https://clinicmaster.dexignzone.com/tailwind/demo/fatloss";

const highlights = [
  "Personalised Weight Management Programmes",
  "Individual Health & Lifestyle Assessment",
  "Nutrition and Dietary Guidance",
  "Lifestyle Modification Support",
  "Regular Progress Monitoring",
];

export default function Hero() {
  return (
    <section
      className="relative z-[1] overflow-hidden bg-center bg-cover min-h-[640px] md:min-h-[700px] xl:min-h-[760px] 2xl:min-h-[800px] pt-28 xl:pt-10 flex items-end"
      style={{
        backgroundImage: `url(${IMG_BASE}/images/hero-banner/banner-1.webp)`,
      }}
    >
      {/* Gradient overlay on left */}
      <div className="absolute top-0 left-0 w-[68%] h-full bg-gradient-to-r from-white/95 via-white/80 to-transparent z-0 max-sm:w-full max-sm:bg-white/70" />

      {/* Blur circles */}
      <div className="absolute top-0 left-0 w-[450px] h-[450px] rounded-full blur-[350px] max-xl:hidden" style={{ background: "var(--gradient-primary-180)" }} />
      <div className="absolute -bottom-[250px] -right-[250px] w-[450px] h-[450px] rounded-full blur-[340px] max-xl:hidden" style={{ background: "var(--gradient-primary-180)" }} />

      <div className="w-full max-w-[1500px] mx-auto px-5 sm:px-10 xl:px-25 h-full relative z-[1]">
        <div className="flex flex-col lg:flex-row lg:items-end h-full">
          {/* Title - shows first on mobile */}
          <div className="lg:w-[54%] w-full self-center order-1 lg:order-1">
            <div className="relative z-[1] mb-5 lg:mb-0">
              <h1 data-reveal data-reveal-delay="0" className="text-3xl sm:text-4xl md:text-5xl xl:text-6xl 2xl:text-6xl font-bold mb-3 mt-2 text-[var(--secondary)]">
                Your Weight Loss Journey Starts With the{" "}
                <span className="relative inline-block text-[var(--primary)]">
                  Right Approach.
                  <svg aria-hidden="true" className="absolute -bottom-2 left-0 h-3 w-full" viewBox="0 0 160 12" fill="none" preserveAspectRatio="none">
                    <path d="M2 7C20 1 36 1 54 7S88 13 106 7s34-6 52 0" stroke="url(#headline-wave)" strokeWidth="3" strokeLinecap="round" />
                    <defs>
                      <linearGradient id="headline-wave" x1="2" y1="6" x2="158" y2="6" gradientUnits="userSpaceOnUse">
                        <stop stopColor="var(--primary)" />
                        <stop offset="1" stopColor="var(--accent)" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </h1>

              {/* Image - shows second on mobile, stays right on desktop */}
              <div className="lg:hidden my-5">
                <div className="relative">
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-3/4 -z-[1] rounded-tl-[200px] shadow-xl" style={{ background: "var(--gradient-primary-180)" }} />
                  <img
                    src="/images/ctrl-atlt-hero.png"
                    alt="Hero"
                    className="w-full max-w-[400px] mx-auto"
                  />
                </div>
              </div>

              <p data-reveal data-reveal-delay="150" className="text-base sm:text-lg xl:text-xl font-normal mb-5 lg:mb-[30px] text-[var(--secondary)]">
                Managing weight is not just about dieting or exercise. At
                Sparsh Integrative Medical Centre, explore personalised weight
                management programmes with health assessments, nutrition
                guidance and lifestyle recommendations for sustainable goals.
              </p>
              <div data-reveal data-reveal-delay="300" className="hero-highlights mb-5 lg:mb-[30px] overflow-hidden rounded-full bg-white/70 px-4 py-2 shadow-sm" aria-label="Programme highlights">
                <div className="hero-highlights-track flex w-max items-center gap-6">
                  {[...highlights, ...highlights].map((highlight, index) => (
                    <span key={`${highlight}-${index}`} className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-[var(--secondary)]">
                      <svg className="h-3.5 w-3.5 shrink-0 text-[var(--primary)]" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                        <path d="M8 0 9.9 6.1 16 8l-6.1 1.9L8 16l-1.9-6.1L0 8l6.1-1.9L8 0Z" />
                      </svg>
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
              <div data-reveal data-reveal-delay="450" className="flex flex-wrap items-center gap-[30px]">
                <a
                  href="#appointment"
                  className="btn-gradient btn-gradient-lg shadow-lg shadow-[rgba(255,81,82,0.3)]"
                >
                  <span className="hidden sm:inline">Book Your Weight Management Consultation</span>
                  <span className="sm:hidden">Book Your Consultation</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Image - desktop only */}
          <div className="lg:w-[46%] w-full hidden lg:block order-2" data-reveal data-reveal-delay="200">
            <div className="relative z-[1]">
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-3/4 -z-[1] rounded-tl-[260px] shadow-xl" style={{ background: "var(--gradient-primary-180)" }} />
              <img
                src="/images/ctrl-atlt-hero.png"
                alt="Hero"
                className="w-full max-w-[700px] mx-auto lg:mx-0"
              />
              {/* Icon circle */}
              <div className="absolute top-[15%] right-0 sm:right-[-30px] lg:right-0 xl:right-0 2xl:right-[30px] w-20 h-20 sm:w-[150px] sm:h-[150px] bg-white rounded-full flex justify-center items-center shadow-lg">
                <svg className="brand-mark w-12 sm:w-20" width="80" height="55" viewBox="0 0 80 55" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24.6761 5.4661H49.3598C50.0084 5.4661 50.534 4.94032 50.534 4.2917C50.534 3.64309 50.0084 3.11731 49.3598 3.11731H24.6761C24.0275 3.11731 23.5017 3.64309 23.5017 4.2917C23.5017 4.94032 24.0275 5.4661 24.6761 5.4661Z" fill="var(--primary)"/>
                  <path d="M2.60066 16.9486H27.2842C27.9328 16.9486 28.4586 16.4228 28.4586 15.7742C28.4586 15.1256 27.9328 14.5999 27.2842 14.5999H2.60066C1.95205 14.5999 1.42627 15.1256 1.42627 15.7742C1.42627 16.4228 1.95205 16.9486 2.60066 16.9486Z" fill="#F05A8D"/>
                  <path d="M9.22656 29.0315C9.22656 29.6801 9.75234 30.2061 10.401 30.2061H35.0845C35.7331 30.2061 36.2589 29.6801 36.2589 29.0315C36.2589 28.3829 35.7331 27.8573 35.0845 27.8573H10.401C9.75234 27.8573 9.22656 28.3829 9.22656 29.0315Z" fill="#F05A8D"/>
                  <path d="M23.3527 42.6805H1.17439C0.525779 42.6805 0 43.2061 0 43.8547C0 44.5033 0.525779 45.0291 1.17439 45.0291H23.3527C24.0013 45.0291 24.5271 44.5033 24.5271 43.8547C24.5271 43.2061 24.0013 42.6805 23.3527 42.6805Z" fill="#F05A8D"/>
                  <path d="M63.2582 12.8291C66.8006 12.8291 69.6724 9.95701 69.6724 6.41448C69.6724 2.87194 66.8004 0 63.2582 0C59.715 0 56.8428 2.87211 56.8428 6.41448C56.8426 9.95701 59.7149 12.8291 63.2582 12.8291Z" fill="#F05A8D"/>
                  <path d="M73.8104 10.982C70.1271 16.1413 65.195 16.7387 59.8877 13.588C59.5264 13.3738 57.9235 12.4907 57.5686 12.2798C49.0307 7.21122 40.5028 9.19889 34.7837 17.2079C32.3534 20.6143 37.9743 23.8431 40.3773 20.4764C43.3323 16.3384 47.0896 15.1411 51.1989 16.4517C49.0948 20.104 47.2553 23.7341 44.6595 28.8915C42.0631 34.0489 36.3305 38.1676 30.8223 34.9463C26.8478 32.6233 23.2636 38.3331 27.2262 40.6489C34.7461 45.0439 43.5635 42.3451 48.0648 36.6321C48.2209 36.7156 48.3859 36.7908 48.5669 36.8541C52.2441 38.1353 57.0643 41.5461 58.5331 42.755C60.0014 43.9638 62.5242 50.122 64.0223 53.2161C65.8397 56.9705 71.7091 54.236 69.8849 50.4657C68.1867 46.9551 65.3362 39.9486 63.1129 38.176C61.3294 36.7543 57.8669 34.1083 54.9302 32.6072C56.9171 28.7588 58.9857 24.9519 61.1635 21.2108C68.1052 23.3377 74.7033 20.8323 79.4025 14.2497C81.8348 10.8438 76.2152 7.61499 73.8104 10.982Z" fill="#F05A8D"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
