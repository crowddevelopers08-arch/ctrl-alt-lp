"use client";

import { useState } from "react";

const doctors = [
  {
    name: "Dr. Amit",
    role: "Ayurvedic Physician",
    image: "/images/ctrl-doctor-1.jpeg",
  },
  {
    name: "Dr. Priyanka Gupta",
    role: "Wellness Consultant",
    image: "/images/ctrl-doctor-2.jpeg",
  },
  {
    name: "Dr. Ajay K Saji",
    role: "Panchakarma Specialist",
    image: "/images/ctrl-doctor-3.jpeg",
  },
];

const socials = [
  { icon: "fa-brands fa-linkedin-in", href: "https://in.linkedin.com/company/ctrlaltheal-wellness" },
  { icon: "fab fa-instagram", href: "https://www.instagram.com/ctrlaltheal?igshid=YmMyMTA2M2Y%3D" },
  { icon: "fa-brands fa-x-twitter", href: "https://x.com/Ctrlaltheal_com?t=xvglqoJZod7i1i7LEAyEXg&s=08" },
  { icon: "fa-brands fa-facebook-f", href: "https://www.facebook.com/CtrlaltHeal/" },
];

export default function Doctors() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section id="doctors" className="px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-[64px]">
      <div className="mx-auto max-w-[1632px]">
        <div className="mx-auto mb-9 max-w-[680px] text-center sm:mb-11">
          <h2 className="font-serif text-[28px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--secondary)] sm:text-[32px] lg:text-[38px] xl:text-[44px]">
            Meet Our <span className="text-[var(--primary)]">Specialists</span>
          </h2>
          <p className="mt-3 text-[13px] leading-[1.8] tracking-[-0.02em] text-[var(--body-color)] sm:text-[14px]">
            Our team of experienced Ayurvedic practitioners is dedicated to guiding you through your personalised wellness journey.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {doctors.map((doctor, index) => (
            <div
              key={doctor.name}
              className="cursor-pointer"
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(-1)}
            >
              <div className="overflow-hidden rounded-2xl bg-[var(--light-bg)]">
                <div className="relative overflow-hidden">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="h-[410px] w-full object-cover transition-transform duration-500"
                    style={{ transform: activeIndex === index ? "scale(1.05)" : "scale(1)" }}
                  />
                  <div
                    className={`absolute inset-0 transition-opacity duration-300 ${activeIndex === index ? "opacity-70" : "opacity-0"}`}
                    style={{ background: "linear-gradient(180deg, var(--secondary) 0%, var(--secondary-dark) 100%)" }}
                  />

                  <ul
                    className={`absolute left-[8%] top-[8%] z-[1] flex flex-col gap-2.5 transition-all duration-300 ${activeIndex === index ? "translate-x-0 opacity-100" : "-translate-x-[100px] opacity-0"}`}
                  >
                    {socials.map((social, si) => (
                      <li key={si}>
                        <a
                          className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-white text-[var(--secondary)] transition-colors hover:bg-[var(--secondary)] hover:text-white"
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <i className={social.icon} />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="px-6 py-5 text-center">
                  <h3 className="font-serif text-[18px] font-bold leading-[1.3] tracking-[-0.02em] text-[var(--secondary)] sm:text-[20px]">
                    {doctor.name}
                  </h3>
                  <span className="mt-1 block text-[13px] tracking-[-0.02em] text-[var(--body-color)] sm:text-[14px]">
                    {doctor.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
