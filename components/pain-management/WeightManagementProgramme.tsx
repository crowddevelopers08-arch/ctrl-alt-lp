"use client";

import { useState, useRef, useEffect } from "react";
import FadeIn from "../scrollanimate";

const programmeAreas = [
  {
    id: "assessment",
    number: "01",
    tag: "A",
    name: "Initial Rehabilitation Assessment",
    points: [
      "Review the patient's medical and rehabilitation history",
      "Assess current mobility and functional abilities",
      "Identify individual rehabilitation needs",
    ],
    image: "/images/pain-management/Initial-Rehabilitation-Assessment.webp",
    imageAlt: "Initial stroke rehabilitation assessment",
  },
  {
    id: "nutrition",
    number: "02",
    tag: "B",
    name: "Mobility & Movement Support",
    points: [
      "Movement and mobility training",
      "Functional rehabilitation activities",
      "Support based on individual abilities",
    ],
    image: "/images/pain-management/Mobility-Movement-Support.jpg",
    imageAlt: "Mobility and movement rehabilitation support",
  },
  {
    id: "lifestyle",
    number: "03",
    tag: "C",
    name: "Everyday Functional Rehabilitation",
    points: [
      "Activities of daily living support",
      "Functional movement guidance",
      "Caregiver education, where available",
    ],
    image: "/images/pain-management/Everyday-Functional-Rehabilitation.avif",
    imageAlt: "Everyday functional rehabilitation support",
  },
  {
    id: "monitoring",
    number: "04",
    tag: "D",
    name: "Personalised Recovery Planning",
    points: [
      "Individualised rehabilitation recommendations",
      "Progress reviews",
      "Continued support and follow-up",
    ],
    image: "/images/pain-management/Personalised-Recovery-Planning.jpg",
    imageAlt: "Personalised stroke recovery planning",
  },
];

function Star() {
  return (
    <svg className="mt-1 h-3.5 w-3.5 shrink-0" viewBox="0 0 16 16" fill="var(--primary)" aria-hidden="true">
      <path d="M8 0 9.9 6.1 16 8l-6.1 1.9L8 16l-1.9-6.1L0 8l6.1-1.9L8 0Z" />
    </svg>
  );
}

function ContactCTA() {
  return (
    <div className="mt-5 p-4 rounded-xl bg-[var(--primary)]/[0.04] border border-[var(--primary)]/[0.12]">
      <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-[var(--primary)] mb-2.5">
        Stroke Rehabilitation
      </p>
      <div className="flex gap-2">
        <a href="#appointment" className="pain-button flex-1 text-center text-[13px] !py-2.5">
          <span className="sm:hidden">Book Now</span><span className="hidden sm:inline">Enquire About Stroke Rehabilitation</span>
        </a>
        <a
          href="tel:+919247599953"
          className="wm-call-wrapper flex items-center gap-1.5 bg-white border border-black/10 text-[var(--secondary)] font-semibold text-[13px] py-2.5 px-4 rounded-[10px] no-underline"
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
            <path
              d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C9.61 21 3 14.39 3 6a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z"
              fill="var(--primary)"
            />
          </svg>
          Let&apos;s Talk
        </a>
      </div>
    </div>
  );
}

export default function WeightManagementProgramme() {
  const [active, setActive] = useState("assessment");
  const current = programmeAreas.find((a) => a.id === active) ?? programmeAreas[0];
  const activeIndex = programmeAreas.findIndex((a) => a.id === active);
  const tabsScrollRef = useRef<HTMLDivElement>(null);
  const isMounted = useRef(false);

  // useEffect(() => {
  //   if (!isMounted.current) {
  //     isMounted.current = true;
  //     return;
  //   }
  //   const container = tabsScrollRef.current;
  //   if (!container) return;
  //   const activeBtn = container.querySelector<HTMLButtonElement>(".wm-tab.active");
  //   if (activeBtn) {
  //     activeBtn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  //   }
  // }, [active]);

  const goPrev = () => { if (activeIndex > 0) setActive(programmeAreas[activeIndex - 1].id); };
  const goNext = () => { if (activeIndex < programmeAreas.length - 1) setActive(programmeAreas[activeIndex + 1].id); };

  return (
    <>
      <style>{`
        .wm-root * { box-sizing: border-box; }

        .wm-fade {
          animation: wmFade 0.35s ease forwards;
        }
        @keyframes wmFade {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .wm-tab {
          flex: 1;
          text-align: left;
          padding: 12px 14px;
          border-radius: 12px;
          border: 1px solid rgba(0,0,0,0.08);
          background: white;
          cursor: pointer;
          transition: border-color 0.2s, background 0.2s, box-shadow 0.2s;
          white-space: nowrap;
        }
        .wm-tab:hover {
          border-color: rgba(0,0,0,0.16);
        }
        .wm-tab.active {
          border-color: rgba(255,81,82,0.45) !important;
          background: rgba(255,81,82,0.06) !important;
          box-shadow: 0 2px 8px rgba(255,81,82,0.1);
        }

        .wm-points li {
          position: relative;
          padding-left: 15px;
          color: var(--body-color);
          font-size: 13px;
          line-height: 1.6;
        }
        .wm-points li::before {
          content: '';
          position: absolute;
          left: 0;
          top: 8px;
          width: 5px;
          height: 5px;
          background: var(--primary);
          border-radius: 50%;
          box-shadow: 0 0 5px rgba(255,81,82,0.5);
        }

        .wm-img-wrap {
          position: relative;
          width: 100%;
          border-radius: 18px;
          overflow: hidden;
          background: #eee;
          min-height: 360px;
        }

        .wm-tabs-scroll {
          display: flex;
          gap: 8px;
          margin-bottom: 24px;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          padding-bottom: 4px;
        }
        .wm-tabs-scroll::-webkit-scrollbar { display: none; }

        @media (min-width: 641px) {
          .wm-call-wrapper { display: none !important; }
        }

        @media (max-width: 1023px) {
          .wm-grid { grid-template-columns: 1fr !important; }
          .wm-img-wrap { min-height: 260px; }
        }

        @media (max-width: 580px) {
          .wm-tab {
            flex: 0 0 auto;
            min-width: 140px;
          }
          .wm-img-wrap { min-height: 220px; }
        }

        .wm-arrow {
          display: none;
          flex-shrink: 0;
          width: 34px; height: 34px;
          border-radius: 50%;
          border: 1.5px solid rgba(0,0,0,0.14);
          background: white;
          color: var(--secondary);
          cursor: pointer;
          align-items: center; justify-content: center;
          transition: background 0.2s, border-color 0.2s;
        }
        .wm-arrow:hover:not(:disabled) {
          background: rgba(255,81,82,0.08);
          border-color: rgba(255,81,82,0.4);
        }
        .wm-arrow:disabled { opacity: 0.28; cursor: default; }

        @media (max-width: 640px) {
          .wm-arrow { display: flex; }
          .wm-tabs-row {
            display: flex;
            align-items: center;
            gap: 8px;
          }
          .wm-tabs-scroll { margin-bottom: 0; flex: 1; }
        }
      `}</style>

      <section
        id="weight-programme"
        className="wm-root bg-white"
        style={{
          padding: "29px 16px",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>

          {/* Header */}
          <FadeIn direction="up">
            <div className="mb-[30px] text-center">
              <span className="subtitle-badge text-xs sm:text-sm">Post-Stroke Rehabilitation</span>
              <h2 className="text-2xl sm:text-[32px] lg:text-[38px] 2xl:text-5xl font-bold capitalize leading-[1.3]">
                Supporting Your Journey Towards Recovery <br className="hidden sm:block" /> After Stroke.
              </h2>
              <p className="text-sm sm:text-base xl:text-lg font-normal leading-[1.6] mt-3 max-w-[920px] mx-auto">
                Recovery following a stroke can involve several stages of rehabilitation and ongoing support. At Sparsh Integrative Medical Centre, enquire about individualised rehabilitation options designed to support movement, functional activities and everyday independence.
              </p>
            </div>
          </FadeIn>

          {/* Tabs */}
          <FadeIn direction="up" delay={150}>
            <div className="wm-tabs-row" style={{ marginBottom: 24 }}>
              <button className="wm-arrow" onClick={goPrev} disabled={activeIndex === 0} aria-label="Previous area">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <div className="wm-tabs-scroll" ref={tabsScrollRef}>
                {programmeAreas.map((area) => (
                  <button
                    key={area.id}
                    onClick={() => setActive(area.id)}
                    className={`wm-tab${active === area.id ? " active" : ""}`}
                  >
                    <span className={`block text-[10px] font-bold tracking-[0.25em] uppercase mb-1 ${active === area.id ? "text-[var(--primary)]" : "text-[var(--secondary)]"}`}>
                      {area.number}
                    </span>
                    <span className={`block text-[13px] font-semibold leading-tight ${active === area.id ? "text-[var(--heading-color)]" : "text-[var(--heading-color)]"}`}>
                      {area.name}
                    </span>
                    <span className={`block text-[10px] font-medium tracking-[0.2em] uppercase mt-1 ${active === area.id ? "text-[var(--primary)]" : "text-[var(--secondary)]"}`}>
                      {area.tag}
                    </span>
                  </button>
                ))}
              </div>

              <button className="wm-arrow" onClick={goNext} disabled={activeIndex === programmeAreas.length - 1} aria-label="Next area">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </FadeIn>

          {/* Card */}
          <FadeIn direction="up" delay={250}>
            <div
              key={active}
              className="wm-fade wm-grid"
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}
            >
              {/* LEFT — Image */}
              <div className="wm-img-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", filter: "contrast(1.04) saturate(1.04)" }}
                />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(0,0,0,0.32) 0%, rgba(0,0,0,0.02) 62%)" }} />
                <div style={{ position: "absolute", bottom: 14, left: 14 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(255,255,255,0.9)", background: "rgba(0,0,0,0.5)", border: "1px solid rgba(255,255,255,0.14)", padding: "5px 12px", borderRadius: 20, backdropFilter: "blur(6px)" }}>
                    {current.name}
                  </span>
                </div>
              </div>

              {/* RIGHT — Content */}
              <div style={{ display: "flex", flexDirection: "column" }}>
                {/* number + tag */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-[var(--primary)]">{current.number}</span>
                  <span className="h-px flex-1 bg-gradient-to-r from-[var(--primary)]/40 to-transparent" />
                  <span className="text-[10px] font-semibold tracking-[0.18em] uppercase text-[var(--body-color)] bg-white border border-black/[0.09] px-2.5 py-1 rounded-full">
                    {current.tag}
                  </span>
                </div>

                {/* title */}
                <h3 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[var(--heading-color)] leading-tight mb-3">
                  {current.name}
                </h3>

                {/* key focus points */}
                <div className="bg-white border border-black/[0.07] rounded-2xl p-4">
                  <p className="text-[10px] font-bold tracking-[0.22em] uppercase text-[var(--primary)] mb-2.5">
                    Key Focus Areas
                  </p>
                  <ul className="wm-points" style={{ display: "flex", flexDirection: "column", gap: 6, listStyle: "none", margin: 0, padding: 0 }}>
                    {current.points.map((point, i) => (
                      <li key={i}>{point}</li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <ContactCTA />
              </div>
            </div>
          </FadeIn>

          {/* Bottom messaging row */}
          <FadeIn direction="up" delay={350}>
            <div className="mt-8 rounded-2xl border border-black/[0.07] bg-white p-6 sm:p-7">
              <div>
                <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[var(--primary)] mb-3.5">
                  Suggested Messaging
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {[
                    "Looking for Post-Stroke Rehabilitation?",
                    "Explore Personalised Stroke Recovery Support.",
                    "Rehabilitation Support After Stroke.",
                    "Take the Next Step in Your Recovery Journey.",
                  ].map((msg) => (
                    <p key={msg} className="flex items-start gap-2 text-sm leading-relaxed text-[var(--body-color)] m-0">
                      <Star />
                      <span>{msg}</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

        </div>
      </section>
    </>
  );
}
