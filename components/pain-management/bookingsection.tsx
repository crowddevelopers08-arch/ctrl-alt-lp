"use client";

import { FormEvent, useState } from "react";

const services = [
  { title: "Back Pain", image: "/images/pain-management/back-pain.webp", concerns: ["Lower back discomfort.", "Upper back pain.", "Difficulty with everyday movements.", "Discomfort associated with prolonged sitting or standing."] },
  { title: "Knee Pain", image: "/images/pain-management/Knee-Pain.jpg", concerns: ["Knee discomfort while walking.", "Difficulty climbing stairs.", "Reduced mobility.", "Discomfort during everyday activities."] },
  { title: "Cervical Pain", image: "/images/pain-management/Cervical-Pain.jpeg", concerns: ["Neck stiffness.", "Restricted neck movement.", "Cervical discomfort.", "Discomfort associated with prolonged desk work or posture."] },
  { title: "Post-Stroke Rehabilitation", image: "/images/pain-management/Post-Stroke-Rehabilitation.jpg", concerns: ["Difficulty with movement and mobility.", "Challenges with everyday activities.", "Muscle weakness following stroke.", "Need for structured rehabilitation and functional support."] },
];

export default function PainBookingSection() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const active = services[activeIndex];
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const form = new FormData(event.currentTarget);
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formName: "pain-management-leads",
          source: "pain management",
          name: form.get("name"),
          phone: form.get("phone"),
          challenge: `Previous treatment: ${form.get("previousTreatment") || "Not specified"} | Treatment required: ${form.get("treatment") || "Not specified"}`,
          preferredTime: form.get("preferredDate"),
          pageUrl: window.location.href,
        }),
      });

      if (!response.ok) throw new Error("Unable to submit enquiry");
      window.location.assign("/painmanagement/thank-you");
    } catch {
      setIsSubmitting(false);
      window.alert("Unable to submit your enquiry right now. Please try again.");
    }
  };

  return (
    <section className="relative overflow-hidden bg-white py-8 sm:py-10 lg:min-h-screen lg:py-8">
      <div className="pointer-events-none absolute right-[3%] top-7 hidden h-[660px] w-[200px] opacity-[0.09] lg:block" aria-hidden="true"><svg viewBox="0 0 150 500" fill="none" className="h-full w-full stroke-[var(--primary)]" strokeWidth="5"><path d="M76 8c-31 0-55 26-55 57v78c0 19 15 34 34 34h42c19 0 34 15 34 34v48c0 19-15 34-34 34H55c-19 0-34 15-34 34v99c0 31 25 56 56 56h17c31 0 56-25 56-56v-73c0-22-18-40-40-40H76" /><circle cx="111" cy="342" r="22" /></svg></div>
      <div className="relative mx-auto w-full max-w-[1432px] px-5 lg:px-0">
        <div className="mx-auto mb-7 max-w-[900px] text-center sm:mb-10 lg:mb-4">
          <h2 className="text-[26px] font-bold leading-[1.18] text-[var(--heading-color)] sm:text-[34px] lg:text-[40px]">Every Pain Condition Needs the Right Attention.</h2>
          <p className="mt-2 text-[14px] leading-[1.7] text-black sm:text-[16px]">Pain can affect different parts of the body and may require different approaches to assessment, treatment and rehabilitation.</p>
          <p className="mt-1 text-[14px] leading-[1.7] text-black sm:text-[16px]">Whether you are experiencing persistent back pain, knee discomfort, cervical pain or require rehabilitation after a stroke, the first step is understanding your condition.</p>
        </div>
        <div className="grid gap-6 sm:gap-9 lg:grid-cols-[474px_minmax(0,1fr)] lg:gap-9">
        <aside id="appointment" className="self-start overflow-hidden rounded-[0_0_6px_6px] bg-white shadow-[0_14px_32px_rgba(0,0,0,0.06)]">
          <div className="bg-[var(--light-bg)] px-5 py-7 sm:px-8 sm:py-9 lg:py-10"><p className="text-[var(--primary)] text-xs font-bold uppercase tracking-[.14em] sm:text-sm">Pain Management</p><h2 className="mt-2 text-[22px] font-bold leading-tight text-[var(--heading-color)] sm:text-[27px]">Book a Consultation</h2></div>
          <form onSubmit={submit} className="space-y-4 px-5 py-7 sm:space-y-6 sm:px-8 sm:py-9 lg:py-10">
            <input name="name" aria-label="Full Name" required placeholder="Full Name" className="h-13 w-full rounded-[8px] border border-[#f0dcd6] px-5 text-[15px] text-[var(--heading-color)] outline-none placeholder:text-[var(--body-color)] focus:border-[var(--primary)] sm:h-16 sm:px-6 sm:text-base" />
            <input name="phone" aria-label="Mobile Number" required type="tel" placeholder="Mobile Number" className="h-13 w-full rounded-[8px] border border-[#f0dcd6] px-5 text-[15px] text-[var(--heading-color)] outline-none placeholder:text-[var(--body-color)] focus:border-[var(--primary)] sm:h-16 sm:px-6 sm:text-base" />
            <input name="previousTreatment" aria-label="Previous treatment" placeholder="Have you already taken any treatment before?" className="h-13 w-full rounded-[8px] border border-[#f0dcd6] px-5 text-[15px] text-[var(--heading-color)] outline-none placeholder:text-[var(--body-color)] focus:border-[var(--primary)] sm:h-16 sm:px-6 sm:text-base" />
            <div className="relative"><select name="treatment" aria-label="Treatment Required" defaultValue="" required className="h-13 w-full appearance-none rounded-[8px] border border-[#f0dcd6] bg-white px-5 text-[15px] text-[var(--body-color)] outline-none focus:border-[var(--primary)] sm:h-16 sm:px-6 sm:text-base"><option value="" disabled>Treatment Required</option>{services.map((service) => <option key={service.title} value={service.title}>{service.title}</option>)}</select><svg className="pointer-events-none absolute right-5 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--primary)] sm:right-6" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"><path d="m5 7 5 5 5-5" /></svg></div>
            <input name="preferredDate" aria-label="Preferred Consultation Date" required type="date" className="h-13 w-full rounded-[8px] border border-[#f0dcd6] px-5 text-[15px] text-[var(--body-color)] outline-none focus:border-[var(--primary)] sm:h-16 sm:px-6 sm:text-base" />
            <button disabled={isSubmitting} className="pain-button w-full py-4 text-[15px] font-bold disabled:cursor-wait disabled:opacity-70 sm:text-base">{isSubmitting ? "Submitting..." : <><span className="sm:hidden">Book Your Consultation</span><span className="hidden sm:inline">Get a Consultation</span></>}</button>
          </form>
        </aside>
        <div className="min-w-0">
          <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-4 sm:gap-x-9 sm:gap-y-7">{services.map((service, index) => <button key={service.title} type="button" onClick={() => setActiveIndex(index)} className="text-left"><div className={`h-[120px] overflow-hidden rounded-[8px] border-[4px] bg-white shadow-[0_8px_20px_rgba(255,81,82,0.12)] sm:h-[160px] sm:border-[5px] ${activeIndex === index ? "border-[var(--primary)]" : "border-white"}`}><img src={service.image} alt="" className="h-full w-full object-cover" /></div><span className={`mt-3 block text-[15px] font-bold leading-tight sm:mt-6 sm:text-[18px] ${activeIndex === index ? "text-[var(--primary)]" : "text-[var(--heading-color)]"}`}>{service.title}</span></button>)}</div>
          <div className="mt-8 max-sm:mt-4 h-px bg-[#eeeeee]" />
          <div className="grid items-center gap-3 py-3 sm:gap-10 sm:py-10 lg:grid-cols-[minmax(0,1fr)_468px] lg:gap-12 lg:py-11"><div className="contents lg:block"><p className="mb-2 text-xs font-semibold uppercase tracking-[.16em] text-[var(--primary)] sm:mb-3 sm:text-sm">Common area of concern</p><h2 className="text-[26px] font-bold leading-[1.12] text-[var(--heading-color)] sm:text-[36px] lg:text-[43px]">{active.title}</h2><ul className="mt-2 space-y-2.5 text-[15px] leading-[1.55] text-[var(--body-color)] sm:mt-6 sm:space-y-3 sm:text-[17px]">{active.concerns.map((concern) => <li key={concern} className="flex gap-2.5 sm:gap-3"><span aria-hidden="true" className="mt-1 shrink-0 text-xs leading-none text-[var(--primary)] sm:text-sm">★</span>{concern}</li>)}</ul><a href="#appointment" className="pain-button order-3 mt-2 inline-flex items-center gap-3 px-5 py-4 text-[14px] font-bold sm:mt-9 sm:px-6 sm:text-[16px] lg:order-none"><span className="sm:hidden">Book Your Consultation</span><span className="hidden sm:inline">Book Your Consultation</span> <span className="text-[22px] leading-none sm:text-[27px]">+</span></a></div><div className="order-2 overflow-hidden rounded-[8px] border-[6px] border-white shadow-[0_9px_23px_rgba(255,81,82,0.15)] sm:border-[10px] lg:order-none lg:h-[353px]"><img src={active.image} alt={active.title} className="h-full w-full object-cover" /></div></div>
        </div>
        </div>
      </div>
    </section>
  );
}
