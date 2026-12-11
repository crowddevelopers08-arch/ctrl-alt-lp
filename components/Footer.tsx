const quickLinks = [
  { label: "Weight Management Programme", href: "#weight-programme" },
  { label: "Book a Consultation", href: "#appointment" },
  { label: "Our Approach", href: "#how-it-works" },
  { label: "FAQs", href: "#faq" },
];

const copyrightYear = 2026;

const companyLinks = [
  { label: "Weight Management", href: "#weight-management" },
  { label: "Services", href: "#services" },
  { label: "Contact Us", href: "#appointment" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];


export default function Footer() {
  return (
    <footer className="pt-5 sm:pt-[50px] relative z-[1] overflow-hidden bg-[var(--light-bg)]">
      {/* CTA Banner */}
      <div className="container">
        <div data-reveal data-reveal-delay="0" className="p-[30px] md:py-[50px] md:px-[60px] bg-[var(--secondary)] rounded-3xl">
          <div className="row g-3 items-center">
            <div className="lg:w-7/12 w-full mb-4 lg:mb-0">
              <h2 className="text-2xl sm:text-3xl md:text-[40px] font-bold text-white leading-[1.15] mb-3">
                Start Working Towards a Healthier You Today.
              </h2>
              <p className="font-medium text-sm sm:text-base text-white/80 leading-[1.7] mb-0">
                Your health journey deserves more than a one-size-fits-all approach. Explore personalised weight management guidance at Sparsh Integrative Medical Centre.
              </p>
            </div>
            <div className="lg:w-5/12 w-full flex flex-col sm:flex-row flex-wrap gap-3 lg:justify-end">
              <a href="#appointment" className="btn-gradient sm:btn-gradient-lg w-full sm:w-auto text-center justify-center whitespace-nowrap">
                Book Your Consultation
              </a>
              <a
                href="tel:+916301889254"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:px-6 rounded-xl border-2 border-white/30 text-white font-semibold text-sm sm:text-base hover:bg-white/10 transition-colors w-full sm:w-auto whitespace-nowrap"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                </svg>
                Talk to Our Wellness Team
              </a>
            </div>
          </div>
        </div>

        {/* Footer Content */}
        <div data-reveal data-reveal-delay="100" className="pt-[50px] sm:pt-20 sm:pb-[30px]">
          <div className="row justify-between">
            {/* Logo & Info */}
            <div className="xl:w-1/4 w-full">
              <div className="mb-[30px]">
                <a href="#" className="inline-flex rounded-3xl bg-white p-2 shadow-sm ring-1 ring-black/5">
                  <img
                    src="/logo-ctrl.jpeg"
                    alt="Ctrl Alt Health"
                    className="h-28 w-28 rounded-2xl object-contain"
                  />
                </a>
              </div>
              <p className="text-sm mb-5 leading-[1.7]">
                Take the first step towards healthier habits and sustainable lifestyle improvements.
              </p>
            </div>

            {/* Links Columns */}
            <div className="xl:w-7/12 w-full">
              <div className="row">
                {/* Support */}
                <div className="xl:w-1/4 sm:w-1/3 w-full">
                  <h2 className="text-xl leading-[1.2] mb-4 font-semibold">
                    Quick Links
                  </h2>
                  <ul>
                    {quickLinks.map((link) => (
                      <li
                        key={link.label}
                        className="relative py-2 text-sm leading-5 font-medium"
                      >
                        <a
                          href={link.href}
                          className="block hover:text-[var(--primary)] transition-colors"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contacts */}
                <div className="xl:w-5/12 sm:w-1/3 w-full">
                  <h2 className="text-xl leading-[1.2] mb-4 font-semibold">
                    Contacts us
                  </h2>
                  <ul>
                    <li className="relative py-2 text-sm leading-5 font-medium mb-2.5">
                      <a href="tel:+916301889254" className="flex gap-2 items-start">
                        <i className="fa-solid fa-phone text-[var(--primary)] text-lg mt-0.5" />
                        +91 6301889254
                      </a>
                    </li>
                    <li className="relative py-2 text-sm leading-5 font-medium mb-2.5">
                      <a href="#" className="flex gap-2 items-start">
                        <i className="fa-solid fa-map-pin text-[var(--primary)] text-lg mt-0.5" />
                        Chilkur Balaji Temple Road, Hyderabad.
                      </a>
                    </li>
                  </ul>
                </div>

                {/* Company */}
                <div className="md:w-1/3 w-1/2">
                  <h2 className="text-xl leading-[1.2] mb-4 font-semibold">
                    Company
                  </h2>
                  <ul>
                    {companyLinks.map((link) => (
                      <li
                        key={link.label}
                        className="relative py-2 text-sm leading-5 font-medium"
                      >
                        <a
                          href={link.href}
                          className="block hover:text-[var(--primary)] transition-colors"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="py-[30px] bg-white text-base">
        <div className="container">
          <div className="row items-center">
            <div className="lg:w-1/2 w-full lg:text-left text-center">
              <p className="text-sm font-medium mb-0">
                © {copyrightYear}{" "}
                <a href="#" className="text-[var(--primary)]">
                  Ctrl Alt Heal | Sparsh
                </a>
                . All Rights Reserved.
              </p>
            </div>
            <div className="lg:w-1/2 w-full lg:text-right text-center">
              <div className="flex items-center justify-center md:justify-center xl:justify-end mt-4 lg:mt-0">
                <p className="text-sm font-medium mb-0">
                  All Rights Reserved |{" "}
                  <a href="/privacy-policy" className="hover:text-[var(--primary)]">
                    Terms and Conditions
                  </a>{" "}
                  |{" "}
                  <a href="/privacy-policy" className="hover:text-[var(--primary)]">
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
