"use client";

import { useRef, useEffect } from "react";

const IMG_BASE = "https://clinicmaster.dexignzone.com/tailwind/demo/fatloss";

const servicesData = [
  {
    title: "Individual Health Assessment",
    desc: "Comprehensive evaluation of health history, lifestyle factors and weight management goals.",
    bgImage: `${IMG_BASE}/images/services/img1.png`,
  },
  {
    title: "Personalised Nutrition Guidance",
    desc: "Tailored dietary recommendations based on individual needs and clinical assessment.",
    bgImage: `${IMG_BASE}/images/services/img2.jpg`,
  },
  {
    title: "Lifestyle-Focused Recommendations",
    desc: "Activity, sleep and stress management guidance integrated into daily routines.",
    bgImage: `${IMG_BASE}/images/services/img3.jpg`,
  },
  {
    title: "Individual Progress Monitoring",
    desc: "Regular reviews to assess improvements and adjust the plan when appropriate.",
    bgImage: `${IMG_BASE}/images/services/img4.jpg`,
  },
  {
    title: "Integrative Wellness Approach",
    desc: "Holistic care combining nutrition, lifestyle and clinical expertise.",
    bgImage: `${IMG_BASE}/images/about/img3.webp`,
  },
  {
    title: "Professional Consultation & Follow-Up",
    desc: "Ongoing professional support with scheduled consultations and follow-up sessions.",
    bgImage: `${IMG_BASE}/images/about/img4.webp`,
  },
];

function ServiceCard({ service, index }: { service: typeof servicesData[number]; index: number }) {
  return (
    <div className="shrink-0 w-[300px] sm:w-[340px] lg:w-[380px]">
      <div
        className="relative rounded-2xl min-h-[375px] h-full overflow-hidden bg-center bg-cover group"
        style={{ backgroundImage: `url(${service.bgImage})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 rounded-2xl bg-white transition-all duration-700 group-hover:bg-transparent" />
        <div
          className="absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-700 group-hover:opacity-100"
          style={{
            background: "linear-gradient(90deg, rgba(255, 81, 82, 0.85) 0%, rgba(255, 178, 102, 0.85) 100%)",
          }}
        />

        <div className="relative z-[1] flex flex-col h-full p-[35px]">
          {/* Number */}
          <div
            className="w-[70px] h-[70px] rounded-2xl flex justify-center items-center shadow-md transition-all duration-300 group-hover:bg-white/20 group-hover:shadow-lg"
            style={{
              background: "linear-gradient(135deg, rgba(255, 81, 82, 0.12), rgba(255, 178, 102, 0.08))",
              boxShadow: "0 10px 30px rgba(255, 81, 82, 0.1)",
            }}
          >
            <span className="text-2xl font-bold text-[var(--primary)] transition-colors duration-300 group-hover:text-white">
              0{index + 1}
            </span>
          </div>

          {/* Text */}
          <div className="mt-auto">
            <h3 className="text-2xl font-semibold mb-1 transition-colors duration-300 group-hover:text-white">
              {service.title}
            </h3>
            <p className="text-base mb-0 transition-colors duration-300 group-hover:text-white/90">
              {service.desc}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Services() {
  const trackRef = useRef<HTMLDivElement>(null);
  const animRef = useRef<number>(0);
  const posRef = useRef(0);
  const pausedRef = useRef(false);
  const halfWidth = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      halfWidth.current = track.scrollWidth / 2;
    };
    measure();
    window.addEventListener("resize", measure);

    const step = () => {
      if (!pausedRef.current) {
        posRef.current -= 1.2;
        if (halfWidth.current > 0 && posRef.current <= -halfWidth.current) {
          posRef.current = 0;
        }
        track.style.transform = `translateX(${posRef.current}px)`;
      }
      animRef.current = requestAnimationFrame(step);
    };
    animRef.current = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const doubled = [...servicesData, ...servicesData];

  return (
    <section
      id="services"
      className="py-[30px] sm:py-10 md:py-[50px] xl:py-[70px] 2xl:py-[100px] bg-[var(--light-bg)] bg-cover overflow-hidden"
      style={{
        backgroundImage: `url(${IMG_BASE}/images/background/pattern1.png)`,
      }}
    >
      {/* Section Head */}
      <div className="container mb-[30px] text-center">
        <span data-reveal data-reveal-delay="0" className="subtitle-badge">Why Choose Sparsh</span>
        <h2 data-reveal data-reveal-delay="100" className="text-2xl sm:text-[32px] lg:text-[38px] 2xl:text-5xl font-bold capitalize leading-[1.3]">
          Personalised Care Beyond <br className="hidden sm:block" />
          Conventional Diet Plans.
        </h2>
      </div>

      {/* Cards Marquee */}
      <div
        onMouseEnter={() => { pausedRef.current = true; }}
        onMouseLeave={() => { pausedRef.current = false; }}
      >
        <div ref={trackRef} className="flex gap-[20px] sm:gap-[30px] w-max pl-4">
          {doubled.map((service, i) => (
            <ServiceCard key={`${service.title}-${i}`} service={service} index={i % servicesData.length} />
          ))}
        </div>
      </div>

      {/* Credibility note */}
      <div data-reveal data-reveal-delay="0" className="container mt-8 sm:mt-10">
        <div className="flex items-center gap-4 rounded-2xl bg-white border border-black/[0.07] p-5 sm:p-6">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full" style={{ background: "var(--gradient-primary)" }}>
            <svg className="h-5 w-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
          </span>
          <p className="text-sm sm:text-base font-medium text-[var(--body)] leading-relaxed m-0">
            Use actual doctor profiles, qualifications, programme details and facility photographs to establish credibility.
          </p>
        </div>
      </div>
    </section>
  );
}
