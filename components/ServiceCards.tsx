"use client";

import { useState } from "react";

const services = [
  {
    num: "01",
    title: "Medical Service",
    desc: "It is a long established fact that a reader will be distracted by the readable content of a page.",
    icon: "flaticon-medical-symbol",
    iconFallback: "🏥",
  },
  {
    num: "02",
    title: "24/7 Medicines",
    desc: "It is a long established fact that a reader will be distracted by the readable content of a page.",
    icon: "flaticon-drugs",
    iconFallback: "💊",
  },
  {
    num: "03",
    title: "Best Doctor",
    desc: "It is a long established fact that a reader will be distracted by the readable content of a page.",
    icon: "flaticon-doctor",
    iconFallback: "👨‍⚕️",
  },
];

export default function ServiceCards() {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section className="relative z-[1] py-[90px] max-sm:pb-10 xl:-mt-[70px]" style={{ background: "linear-gradient(180deg, transparent 0%, rgba(255,247,243,0.5) 100%)" }}>
      <div className="container">
        <div className="row justify-center">
          {services.map((service, index) => (
            <div
              key={service.num}
              className="xl:w-1/3 md:w-1/2 w-full mb-[30px] relative cursor-pointer"
              onMouseEnter={() => setActiveIndex(index)}
            >
              <div
                className={`relative p-8 pr-28 pb-6 z-[1] min-h-[200px] h-full overflow-hidden rounded-2xl transition-all duration-500 ${
                  activeIndex === index
                    ? "text-white"
                    : "bg-[var(--light-bg)] text-inherit"
                }`}
                style={
                  activeIndex === index
                    ? { background: "var(--gradient-primary)" }
                    : {}
                }
              >
                {/* Number watermark */}
                <span
                  className={`absolute right-6 top-5 text-8xl font-semibold leading-[1.2] transition-colors duration-500 ${
                    activeIndex === index
                      ? "text-white/20"
                      : "text-[var(--secondary)] opacity-10"
                  }`}
                >
                  {service.num}
                </span>

                {/* Icon box */}
                <div
                  className={`w-[90px] h-[90px] absolute right-0 bottom-0 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                    activeIndex === index
                      ? ""
                      : "bg-white"
                  }`}
                  style={
                    activeIndex === index
                      ? { background: "var(--gradient-primary)" }
                      : {}
                  }
                >
                  <span
                    className={`text-5xl ${
                      activeIndex === index ? "text-white" : "text-[var(--primary)]"
                    }`}
                  >
                    {service.iconFallback}
                  </span>
                </div>

                {/* Content */}
                <div className="relative z-[1]">
                  <h3
                    className={`text-lg lg:text-2xl mb-3 lg:mb-5 pb-3 lg:pb-5 font-semibold relative after:w-full after:h-px after:absolute after:left-0 after:bottom-0 ${
                      activeIndex === index
                        ? "text-white after:bg-gradient-to-r after:from-white/50 after:to-transparent"
                        : "after:bg-gradient-to-r after:from-[var(--secondary)]/30 after:to-transparent"
                    }`}
                  >
                    {service.title}
                  </h3>
                  <p className={activeIndex === index ? "text-white/90" : ""}>
                    {service.desc}
                  </p>
                  <a
                    href="#"
                    className={`font-medium mt-6 block ${
                      activeIndex === index ? "text-white" : "text-[var(--primary)]"
                    }`}
                  >
                    Read More <i className="fa-solid fa-arrow-right ml-1" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
