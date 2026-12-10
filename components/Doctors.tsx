"use client";

import { useState } from "react";

const IMG_BASE = "https://clinicmaster.dexignzone.com/tailwind/demo/fatloss";

const doctors = [
  {
    name: "Dr. Sophia Taylor",
    role: "Nutrition Specialist",
    image: `${IMG_BASE}/images/team/img1.webp`,
  },
  {
    name: "Dr. James Anderson",
    role: "Obesity Medicine",
    image: `${IMG_BASE}/images/team/img2.webp`,
  },
  {
    name: "Dr. Michael Carter",
    role: "Internal Medicine",
    image: `${IMG_BASE}/images/team/img3.webp`,
  },
  {
    name: "Dr. Emily Brown",
    role: "Nutrition Specialist",
    image: `${IMG_BASE}/images/team/img4.webp`,
  },
];

const socials = [
  { icon: "fa-brands fa-linkedin-in", href: "#" },
  { icon: "fab fa-instagram", href: "#" },
  { icon: "fa-brands fa-x-twitter", href: "#" },
  { icon: "fa-brands fa-facebook-f", href: "#" },
];

export default function Doctors() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section className="py-[30px] sm:py-10 md:py-[50px] xl:py-[70px] 2xl:py-[100px]">
      <div className="container">
        {/* Section Head */}
        <div className="mb-5 sm:mb-[30px] text-center">
          <span className="subtitle-badge">Best Doctors</span>
          <h2 className="text-2xl sm:text-[32px] lg:text-[38px] 2xl:text-5xl font-bold capitalize leading-[1.3]">
            Our Specialist Doctors
          </h2>
        </div>

        {/* Doctor Cards */}
        <div className="row">
          {doctors.map((doctor, index) => (
            <div
              key={doctor.name}
              className="xl:w-1/4 sm:w-1/2 w-full mb-[30px] cursor-pointer"
              onMouseEnter={() => setActiveIndex(index)}
            >
              <div className="pt-[30px] bg-white rounded-2xl overflow-hidden relative">
                {/* Image */}
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full"
                  />
                  {/* Gradient overlay on active */}
                  <div
                    className={`absolute bottom-0 left-0 w-full h-full transition-opacity duration-300 ${
                      activeIndex === index ? "opacity-80" : "opacity-0"
                    }`}
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(239, 87, 141, 0.7) 0%, rgba(255, 140, 112, 0.7) 100%)",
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
