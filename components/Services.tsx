"use client";

import { useState } from "react";

const IMG_BASE = "https://clinicmaster.dexignzone.com/tailwind/demo/fatloss";

const servicesData = [
  {
    title: "Medical Supervision",
    desc: "Physician-guided weight loss plans, metabolic testing",
    bgImage: `${IMG_BASE}/images/services/img1.png`,
  },
  {
    title: "Nutritional Counseling",
    desc: "Personalized diet plans, meal planning",
    bgImage: `${IMG_BASE}/images/services/img2.jpg`,
  },
  {
    title: "Exercise Programs",
    desc: "Customized fitness routines, personal training",
    bgImage: `${IMG_BASE}/images/services/img3.jpg`,
  },
  {
    title: "Behavioral Therapy",
    desc: "Coaching, support groups, cognitive behavioral therapy",
    bgImage: `${IMG_BASE}/images/services/img4.jpg`,
  },
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      className="py-[30px] sm:py-10 md:py-[50px] xl:py-[70px] 2xl:py-[100px] bg-[var(--light-bg)] bg-cover"
      style={{
        backgroundImage: `url(${IMG_BASE}/images/background/pattern1.png)`,
      }}
    >
      <div className="container">
        {/* Section Head */}
        <div className="mb-[30px] text-center">
          <span className="subtitle-badge">Services</span>
          <h2 className="text-2xl sm:text-[32px] lg:text-[38px] 2xl:text-5xl font-bold capitalize leading-[1.3]">
            Comprehensive Weight Loss <br className="hidden sm:block" /> &
            Wellness Plans
          </h2>
        </div>

        {/* Service Cards */}
        <div className="row gx-lg-4">
          {servicesData.map((service, index) => (
            <div
              key={service.title}
              className="xl:w-1/4 md:w-1/2 w-full mb-[30px] relative cursor-pointer"
              onMouseEnter={() => setActiveIndex(index)}
            >
              <div
                className="relative rounded-2xl min-h-[375px] h-full overflow-hidden bg-center bg-cover"
                style={{ backgroundImage: `url(${service.bgImage})` }}
              >
                {/* White overlay (default) or gradient overlay (active) */}
                <div
                  className={`absolute top-0 left-0 w-full h-full rounded-2xl transition-all duration-700 ${
                    activeIndex === index ? "" : "bg-white"
                  }`}
                  style={
                    activeIndex === index
                      ? {
                          background:
                            "linear-gradient(90deg, rgba(239, 87, 141, 0.85) 0%, rgba(255, 140, 112, 0.85) 100%)",
                        }
                      : {}
                  }
                />

                <div className="relative z-[1] flex flex-col h-full p-[35px]">
                  {/* Icon */}
                  <div
                    className={`w-[120px] h-[120px] rounded-3xl flex justify-center items-center transition-all duration-300 ${
                      activeIndex === index
                        ? "bg-white/20 shadow-lg"
                        : "shadow-md"
                    }`}
                    style={
                      activeIndex !== index
                        ? {
                            background:
                              "linear-gradient(135deg, rgba(255, 81, 82, 0.12), rgba(255, 178, 102, 0.08))",
                            boxShadow: "0 10px 30px rgba(255, 81, 82, 0.1)",
                          }
                        : {}
                    }
                  >
                    <span
                      className={`text-4xl ${
                        activeIndex === index
                          ? "text-white"
                          : "text-[var(--secondary)]"
                      }`}
                    >
                      {index === 0 && <i className="fa-solid fa-eye" />}
                      {index === 1 && <i className="fa-solid fa-clipboard-list" />}
                      {index === 2 && <i className="fa-solid fa-heartbeat" />}
                      {index === 3 && <i className="fa-solid fa-brain" />}
                    </span>
                  </div>

                  {/* Text */}
                  <div className="mt-auto">
                    <h3
                      className={`text-2xl font-semibold mb-1 ${
                        activeIndex === index ? "text-white" : ""
                      }`}
                    >
                      {service.title}
                    </h3>
                    <p
                      className={`text-base mb-0 ${
                        activeIndex === index ? "text-white/90" : ""
                      }`}
                    >
                      {service.desc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
