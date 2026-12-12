"use client";

import { useState } from "react";

const doctors = [
  {
    name: "Dr. Amit",
    role: "",
    image: "/images/ctrl-doctor-1.jpeg",
  },
  {
    name: "Dr. Priyanka Gupta",
    role: "",
    image: "/images/ctrl-doctor-2.jpeg",
  },
  {
    name: "Dr. Ajay K Saji",
    role: "",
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
    <section className="py-[30px] sm:py-10 md:py-[50px] xl:py-[50px] 2xl:py-[60px]">
      <div className="container">
        {/* Section Head */}
        <div className="mb-5 sm:mb-[30px] text-center">
          <span data-reveal data-reveal-delay="0" className="subtitle-badge">Best Doctors</span>
          <h2 data-reveal data-reveal-delay="100" className="text-2xl sm:text-[32px] lg:text-[38px] 2xl:text-5xl font-bold capitalize leading-[1.3]">
            Our Specialist Doctors
          </h2>
        </div>

        {/* Doctor Cards */}
        <div className="row justify-center">
          {doctors.map((doctor, index) => (
            <div
              key={doctor.name}
              data-reveal data-reveal-delay={`${200 + index * 100}`}
              className="xl:w-1/4 sm:w-1/2 w-full mb-[30px] cursor-pointer"
              onMouseEnter={() => setActiveIndex(index)}
            >
              <div className="pt-[0px] bg-white rounded-2xl overflow-hidden relative">
                {/* Image */}
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="h-[410px] w-full object-cover"
                  />
                  {/* Gradient overlay on active */}
                  <div
                    className={`absolute bottom-0 left-0 w-full h-full transition-opacity duration-300 ${
                      activeIndex === index ? "opacity-80" : "opacity-0"
                    }`}
                    style={{
                      background: "var(--gradient-primary-180)",
                    }}
                  />

                  {/* Social Links */}
                  <ul
                    className={`absolute top-[8%] left-[8%] flex flex-col gap-2.5 z-[1] transition-transform duration-300 ${
                      activeIndex === index
                        ? "translate-x-0"
                        : "-translate-x-[100px]"
                    }`}
                  >
                    {socials.map((social, si) => (
                      <li key={si}>
                        <a
                          className="text-[var(--primary)] w-[46px] h-[46px] flex items-center justify-center rounded-full bg-white hover:bg-[var(--primary)] hover:text-white transition-colors"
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

                {/* Info */}
                <div className="pt-[25px] bg-white text-center relative">
                  <h3 className="text-xl font-bold mb-0">
                    <a href="#">{doctor.name}</a>
                  </h3>
                  <span className="text-sm text-[var(--secondary)] block">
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
