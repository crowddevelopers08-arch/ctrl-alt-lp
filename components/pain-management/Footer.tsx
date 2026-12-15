const copyrightYear = 2026;


export default function Footer() {
  return (
    <footer className="pt-5 sm:pt-[50px] relative z-[1] overflow-hidden bg-[var(--light-bg)]">
      {/* CTA Banner */}
      <div className="container">
        <div className="p-5 sm:p-[30px] md:py-[50px] md:px-[60px] bg-[var(--secondary)] rounded-2xl sm:rounded-3xl">
          <div className="row g-3 items-center">
            <div className="lg:w-7/12 w-full mb-4 lg:mb-0">
              <h2 className="text-[22px] sm:text-3xl md:text-[40px] font-bold text-white leading-[1.15] mb-2 sm:mb-3">
                Take the First Step Towards Better Movement and Wellbeing.
              </h2>
              <p className="font-medium text-[13px] sm:text-sm md:text-base text-white/80 leading-[1.6] sm:leading-[1.7] mb-0">
                Don&apos;t let persistent pain or mobility challenges prevent you from enjoying everyday activities. Explore personalised pain management and rehabilitation options at Sparsh Integrative Medical Centre.
              </p>
            </div>
            <div className="lg:w-5/12 w-full flex flex-col sm:flex-row flex-wrap gap-2.5 sm:gap-3 lg:justify-end">
              <a href="#appointment" className="pain-button inline-flex min-h-11 sm:min-h-12 w-full items-center justify-center px-5 py-2.5 sm:py-3 text-center text-[13px] sm:text-sm font-semibold whitespace-nowrap sm:w-auto sm:px-7 sm:text-base">
                Book Your Consultation
              </a>
              <a
                href="tel:+919247599953"
                className="pain-button inline-flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 sm:px-6 text-white font-semibold text-[13px] sm:text-sm md:text-base w-full sm:w-auto whitespace-nowrap"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                Talk to Our Healthcare Team
              </a>
            </div>
          </div>
        </div>

        {/* Footer Content */}
        <div className="pt-8 pb-6 sm:pt-16 sm:pb-[40px]">
          <div className="grid gap-8 sm:gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start lg:gap-16">
            {/* Logo & Info */}
            <div className="text-center sm:text-left">
              <div className="mb-4 sm:mb-5">
                <a href="#" className="inline-flex rounded-[10px] bg-white p-1.5 sm:p-2 shadow-sm ring-1 ring-black/5">
                  <img
                    src="/logo-ctrl.jpeg"
                    alt="Ctrl Alt Health"
                    className="h-20 w-20 sm:h-24 sm:w-24 rounded-[8px] object-contain"
                  />
                </a>
              </div>
              <p className="mb-0 mx-auto sm:mx-0 max-w-[270px] text-[13px] sm:text-sm leading-[1.7] text-[var(--body-color)]">
                Personalised pain management and rehabilitation support for better everyday movement and wellbeing.
              </p>
            </div>

            {/* Contacts */}
            <div className="pt-2">
                  <ul className="grid gap-6 sm:gap-8 sm:grid-cols-2">
                    <li className="text-[13px] sm:text-sm font-medium leading-5">
                      <h2 className="mb-3 sm:mb-5 text-lg sm:text-xl font-semibold leading-[1.2] text-[var(--heading-color)]">Contacts us</h2>
                      <a href="tel:+919247599953" className="flex gap-3 items-start">
                        <i className="fa-solid fa-phone mt-0.5 text-lg text-[var(--primary)]" />
                        +91 9247599953
                      </a>
                    </li>
                    <li className="text-[13px] sm:text-sm font-medium leading-5">
                      <h2 className="mb-3 sm:mb-5 text-lg sm:text-xl font-semibold leading-[1.2] text-[var(--heading-color)]">Address</h2>
                      <a href="#" className="flex gap-3 items-start">
                        <i className="fa-solid fa-map-pin mt-0.5 text-lg text-[var(--primary)]" />
                        <span>Chilkur Balaji Temple Road, Hyderabad.</span>
                      </a>
                    </li>
                  </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="py-5 sm:py-[30px] bg-white text-base">
        <div className="container">
          <div className="row items-center">
            <div className="lg:w-1/2 w-full lg:text-left text-center">
              <p className="text-xs sm:text-sm font-medium mb-0">
                © {copyrightYear}{" "}
                <a href="#" className="text-[var(--primary)]">
                  Ctrl Alt Heal | Sparsh
                </a>
                . All Rights Reserved.
              </p>
            </div>
            <div className="lg:w-1/2 w-full lg:text-right text-center">
              <div className="flex items-center justify-center md:justify-center xl:justify-end mt-4 lg:mt-0">
                <p className="text-xs sm:text-sm font-medium mb-0">
                  All Rights Reserved |{" "}
                  <a href="/painmanagement/privacy-policy" className="hover:text-[var(--primary)]">
                    Privacy Policy
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
