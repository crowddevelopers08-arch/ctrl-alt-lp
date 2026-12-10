const supportLinks = [
  "Getting started",
  "Help center",
  "Server status",
  "Report a bug",
  "Chat support",
];

const companyLinks = ["About", "Contact us", "Careers", "Culture", "Blog"];

const socials = [
  { icon: "fa-brands fa-facebook-f", href: "#" },
  { icon: "fa-brands fa-instagram", href: "#" },
  { icon: "fa-brands fa-linkedin", href: "#" },
  { icon: "fa-brands fa-youtube", href: "#" },
];

export default function Footer() {
  return (
    <footer className="pt-5 sm:pt-[50px] relative z-[1] overflow-hidden bg-[var(--light-bg)]">
      {/* Meet The Doctor CTA */}
      <div className="container">
        <div className="p-[30px] md:py-[50px] md:px-[60px] bg-[var(--secondary)] rounded-3xl">
          <div className="row g-3 items-center justify-center">
            <div className="lg:w-5/12 w-full">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-[1.1]">
                Meet The Doctor
              </h2>
            </div>
            <div className="lg:w-1/3 md:w-7/12 sm:w-2/3 w-full">
              <h3 className="text-lg sm:text-2xl md:text-2xl font-bold text-white">
                Best In The Best
              </h3>
              <p className="font-medium text-sm sm:text-lg text-white/80">
                Providing the Best Plans and Support for Your Weight Loss
                Journey.
              </p>
            </div>
            <div className="lg:w-1/4 md:w-5/12 sm:w-1/3 w-full flex lg:justify-end">
              <a
                href="#"
                className="w-[100px] h-[100px] md:w-[140px] md:h-[140px] rounded-2xl flex items-center justify-center relative z-[1] ml-auto"
                style={{
                  background:
                    "var(--gradient-primary)",
                }}
              >
                <div
                  className="absolute top-1/2 left-1/2 w-[95%] h-[95%] bg-[var(--secondary)] -z-[1] rounded-2xl"
                  style={{
                    transform: "translate(-50%, -50%)",
                  }}
                />
                <i className="fa-solid fa-arrow-up-right-from-square text-4xl md:text-5xl text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Content */}
        <div className="pt-[50px] sm:pt-20 sm:pb-[30px]">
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
                Lorem ipsum dolor sit amet consectetur adipiscing elit aliquam
              </p>
              <ul className="flex gap-2.5">
                {socials.map((social, i) => (
                  <li key={i}>
                    <a
                      className="w-[45px] h-[45px] leading-[45px] text-center text-sm block rounded-full bg-white text-[var(--primary)] hover:text-white hover:bg-[var(--primary)] transition-colors"
                      href={social.href}
                    >
                      <i className={social.icon} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Links Columns */}
            <div className="xl:w-7/12 w-full">
              <div className="row">
                {/* Support */}
                <div className="xl:w-1/4 sm:w-1/3 w-full">
                  <h2 className="text-xl leading-[1.2] mb-4 font-semibold">
                    Support
                  </h2>
                  <ul>
                    {supportLinks.map((link) => (
                      <li
                        key={link}
                        className="relative py-2 text-sm leading-5 font-medium"
                      >
                        <a
                          href="#"
                          className="block hover:text-[var(--primary)] transition-colors"
                        >
                          {link}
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
                      <a href="tel:+11234567890" className="flex gap-2 items-start capitalize">
                        <i className="fa-solid fa-phone text-[var(--primary)] text-lg mt-0.5" />
                        +1 123 456 7890
                      </a>
                    </li>
                    <li className="relative py-2 text-sm leading-5 font-medium mb-2.5">
                      <a href="mailto:info@example.com" className="flex gap-2 items-start capitalize">
                        <i className="fa-solid fa-envelope text-[var(--primary)] text-lg mt-0.5" />
                        info@example.com
                      </a>
                    </li>
                    <li className="relative py-2 text-sm leading-5 font-medium mb-2.5">
                      <a href="#" className="flex gap-2 items-start capitalize">
                        <i className="fa-solid fa-map-pin text-[var(--primary)] text-lg mt-0.5" />
                        794 Mcallister St San Francisco, 94102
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
                        key={link}
                        className="relative py-2 text-sm leading-5 font-medium"
                      >
                        <a
                          href="#"
                          className="block hover:text-[var(--primary)] transition-colors"
                        >
                          {link}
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
                © 2026{" "}
                <a href="#" className="text-[var(--primary)]">
                  DexignZone
                </a>{" "}
                Theme. All Rights Reserved.
              </p>
            </div>
            <div className="lg:w-1/2 w-full lg:text-right text-center">
              <div className="flex items-center justify-center md:justify-center xl:justify-end mt-4 lg:mt-0">
                <p className="text-sm font-medium mb-0">
                  All Rights Reserved |{" "}
                  <a href="#" className="hover:text-[var(--primary)]">
                    Terms and Conditions
                  </a>{" "}
                  |{" "}
                  <a href="#" className="hover:text-[var(--primary)]">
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
