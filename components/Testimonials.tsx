"use client";

import { useState } from "react";

const IMG_BASE = "https://clinicmaster.dexignzone.com/tailwind/demo/fatloss";

const testimonials = [
  {
    name: "Lila Rae",
    avatar: `${IMG_BASE}/images/avatar/small/avatar6.png`,
    before: `${IMG_BASE}/images/compare/before1.png`,
    after: `${IMG_BASE}/images/compare/after1.png`,
    quote:
      "Lorem Ipsum has been the idustry standard dummy text ecer since the 1500s,Lorem Ipsum has been the idustry standard dummy text ecer since the 1500s,Lorem Ipsum has been the idustry standard dummy text ecer since the 1500s,",
    heading: "I never thought I'd feel this Confident again!",
  },
  {
    name: "Zoya Bliss",
    avatar: `${IMG_BASE}/images/avatar/small/avatar2.webp`,
    before: `${IMG_BASE}/images/compare/before2.png`,
    after: `${IMG_BASE}/images/compare/after2.png`,
    quote:
      "Lorem Ipsum has been the idustry standard dummy text ecer since the 1500s,Lorem Ipsum has been the idustry standard dummy text ecer since the 1500s,Lorem Ipsum has been the idustry standard dummy text ecer since the 1500s,",
    heading: "I never thought I'd feel this Confident again!",
  },
  {
    name: "Lyra Snow",
    avatar: `${IMG_BASE}/images/avatar/small/avatar7.png`,
    before: `${IMG_BASE}/images/compare/before3.png`,
    after: `${IMG_BASE}/images/compare/after3.png`,
    quote:
      "Lorem Ipsum has been the idustry standard dummy text ecer since the 1500s,Lorem Ipsum has been the idustry standard dummy text ecer since the 1500s,Lorem Ipsum has been the idustry standard dummy text ecer since the 1500s,",
    heading: "I never thought I'd feel this Confident again!",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [sliderPos, setSliderPos] = useState(50);
  const t = testimonials[current];

  return (
    <section className="py-[30px] sm:py-10 md:py-[50px] xl:py-[70px] 2xl:py-[100px]">
      <div className="container">
        {/* Section Head */}
        <div className="mb-[30px] text-center">
          <span className="subtitle-badge">Testimonials</span>
          <h2 className="text-2xl sm:text-[32px] lg:text-[38px] 2xl:text-5xl font-bold capitalize leading-[1.3]">
            Before & After Real <br className="hidden sm:block" />{" "}
            Transformations, Real Stories
          </h2>
        </div>

        {/* Testimonial Content */}
        <div className="row">
          {/* Before/After Slider */}
          <div className="lg:w-7/12 w-full mb-4">
            <div
              className="relative overflow-hidden h-[380px] sm:h-[500px] rounded-3xl"
              style={{ direction: "ltr" }}
            >
              {/* Before Image (clipped) */}
              <div
                className="absolute inset-0"
                style={{
                  clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0% 100%)`,
                }}
              >
                <img
                  src={t.before}
                  alt="Before"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              {/* After Image */}
              <img
                src={t.after}
                alt="After"
                className="w-full h-full object-cover object-center"
              />

              {/* Slider Input */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="absolute inset-0 cursor-pointer opacity-0 w-full h-full z-10"
              />

              {/* Slider Line */}
              <div
                className="absolute inset-0 w-0.5 h-full bg-white pointer-events-none"
                style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
              />

              {/* Slider Button */}
              <div
                className="absolute p-2 top-1/2 pointer-events-none flex gap-3 items-center justify-center text-xl bg-white text-black rounded-full w-[60px] h-[60px]"
                style={{
                  left: `${sliderPos}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <i className="fa-solid fa-angle-left" />
                <i className="fa-solid fa-angle-right" />
              </div>
            </div>
          </div>

          {/* Testimonial Text Card */}
          <div className="lg:w-5/12 w-full mb-5">
            <div className="h-full rounded-2xl">
              <div
                className="p-6 sm:p-10 h-full flex flex-col rounded-2xl"
                style={{
                  background:
                    "var(--gradient-primary)",
                }}
              >
                {/* Header */}
                <div className="relative pb-4 sm:pb-6 mb-4 sm:mb-6 flex items-center after:absolute after:bottom-0 after:left-0 after:right-0 after:h-px after:bg-gradient-to-r after:from-white/50 after:to-transparent">
                  <i className="fa-solid fa-quote-left text-4xl sm:text-5xl mr-4 text-white" />
                  <h4 className="text-lg sm:text-xl text-white max-w-[295px]">
                    {t.heading}
                  </h4>
                </div>

                {/* Quote */}
                <p className="text-white text-base sm:text-[17px] xl:text-lg mb-4 sm:mb-10">
                  {t.quote}
                </p>

                {/* Author */}
                <div className="flex justify-end items-center gap-2.5 mt-auto">
                  <h5 className="text-white text-lg">{t.name}</h5>
                  <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                    <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pagination Dots */}
        <div className="flex justify-center gap-2 mt-4">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setCurrent(i);
                setSliderPos(50);
              }}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                current === i
                  ? "w-8 bg-[var(--primary)]"
                  : "bg-[var(--primary)]/30"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
