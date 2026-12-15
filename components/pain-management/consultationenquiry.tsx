"use client";

import { FormEvent, useState } from "react";

export default function ConsultationEnquiry() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function submitEnquiry(event: FormEvent<HTMLFormElement>) {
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
  }

  return (
    <section id="consultation-enquiry" className="bg-white px-4 py-10 sm:px-8 sm:py-14 lg:py-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="mx-auto max-w-[820px] text-center">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[.18em] text-[var(--primary)] sm:mb-3 sm:text-xs">Pain Management Consultation</p>
          <h2 className="text-[24px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--heading-color)] sm:text-[32px] lg:text-[42px]">Let&apos;s Understand Your Pain Management Needs.</h2>
          <p className="mt-2 text-[13px] leading-[1.7] text-[var(--body-color)] sm:text-[15px] lg:text-base xl:text-lg">Share your details with us. Our team will contact you to help you understand the available consultation and treatment options.</p>
        </div>

        <form onSubmit={submitEnquiry} className="mt-7 sm:mt-10">
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-5 xl:gap-3">
            <input name="name" aria-label="Full Name" required placeholder="Full Name" className="h-13 min-w-0 rounded-[8px] border border-[var(--primary)]/15 bg-white px-4 text-[14px] text-[var(--heading-color)] outline-none placeholder:text-[var(--body-color)] focus:border-[var(--primary)] sm:h-15 sm:rounded-[10px] sm:px-5 sm:text-[15px]" />
            <input name="phone" aria-label="Mobile Number" required type="tel" placeholder="Mobile Number" className="h-13 min-w-0 rounded-[8px] border border-[var(--primary)]/15 bg-white px-4 text-[14px] text-[var(--heading-color)] outline-none placeholder:text-[var(--body-color)] focus:border-[var(--primary)] sm:h-15 sm:rounded-[10px] sm:px-5 sm:text-[15px]" />
            <input name="previousTreatment" aria-label="Previous treatment" placeholder="Previous treatment, if any" className="h-13 min-w-0 rounded-[8px] border border-[var(--primary)]/15 bg-white px-4 text-[14px] text-[var(--heading-color)] outline-none placeholder:text-[var(--body-color)] focus:border-[var(--primary)] sm:h-15 sm:rounded-[10px] sm:px-5 sm:text-[15px]" />
            <div className="relative min-w-0"><select name="treatment" aria-label="Treatment Required" defaultValue="" required className="h-13 w-full appearance-none rounded-[8px] border border-[var(--primary)]/15 bg-white px-4 pr-10 text-[14px] text-[var(--body-color)] outline-none focus:border-[var(--primary)] sm:h-15 sm:rounded-[10px] sm:px-5 sm:text-[15px]"><option value="" disabled>Treatment Required</option><option>Back Pain</option><option>Knee Pain</option><option>Cervical Pain</option><option>Post-Stroke Rehabilitation</option></select><svg className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--primary)]" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"><path d="m5 7 5 5 5-5" /></svg></div>
            <input name="preferredDate" aria-label="Preferred Consultation Date" required type="date" className="h-13 min-w-0 rounded-[8px] border border-[var(--primary)]/15 bg-white px-4 text-[14px] text-[var(--body-color)] outline-none focus:border-[var(--primary)] sm:h-15 sm:rounded-[10px] sm:px-5 sm:text-[15px]" />
          </div>
          <div className="mt-4 text-center sm:mt-5"><button disabled={isSubmitting} type="submit" className="pain-button w-full px-6 py-3.5 text-[15px] font-semibold disabled:cursor-wait disabled:opacity-70 sm:w-auto sm:px-8 sm:py-4 sm:text-base">{isSubmitting ? "Submitting..." : <><span className="sm:hidden">Book Your Consultation</span><span className="hidden sm:inline">Get a Consultation</span></>}</button></div>
        </form>
      </div>
    </section>
  );
}
