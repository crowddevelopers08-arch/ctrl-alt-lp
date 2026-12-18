"use client";

import { FormEvent, useState } from "react";

const faqs = [
  ["How can I get started with a de-addiction programme?", "You can submit an enquiry or contact the Sparsh healthcare team to understand the available services and consultation process."],
  ["Can family members enquire on behalf of someone?", "Yes. Family members can contact the healthcare team to understand available support options."],
  ["Is the enquiry confidential?", "Enquiries should be handled in accordance with the centre's privacy and confidentiality practices."],
  ["Does Sparsh offer alcohol de-addiction support?", "Contact the healthcare team to confirm the available alcohol recovery services and programme details."],
  ["Is the programme residential or outpatient?", "The available programme format, facilities and eligibility should be confirmed directly with the centre."],
  ["Is medical supervision available during withdrawal?", "Please consult the healthcare team to establish whether medically supervised withdrawal management is available. Alcohol and certain substance withdrawals can be dangerous and may require urgent specialist medical care."],
  ["Can family members participate in the recovery process?", "Family involvement and guidance can be discussed with the healthcare team, subject to the individual's consent and clinical requirements."],
];

export default function DeaddictionContactFaq() {
  const [activeFaq, setActiveFaq] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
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
          formName: "deaddiction-leads",
          source: "deaddiction form",
          name: form.get("name"),
          phone: form.get("phone"),
          challenge: form.get("email") || "Not specified",
          preferredTime: form.get("preferredTime"),
          pageUrl: window.location.href,
        }),
      });

      if (!response.ok) throw new Error("Unable to submit enquiry");
      window.location.assign("/deaddiction/thank-you");
    } catch {
      setIsSubmitting(false);
      window.alert("Unable to submit your enquiry right now. Please try again.");
    }
  };

  return (
    <section id="contact" className="bg-white px-5 py-4 sm:px-8 sm:py-20 lg:py-8">
      <div className="mx-auto grid max-w-[1320px] gap-7 lg:grid-cols-2 lg:gap-10">
        <div className="rounded-[20px] bg-[var(--light-bg)] p-6 sm:p-9 lg:p-10"><p className="text-xs font-bold uppercase tracking-[.18em] text-[var(--primary)]">Confidential Enquiry</p><h2 className="mt-3 text-[28px] font-extrabold leading-[1.15] tracking-[-.04em] text-[var(--heading-color)] sm:text-[38px]">Taking the First Step Is Important. Let&apos;s Talk.</h2><p className="mt-4 text-[14px] leading-[1.7] text-[var(--body-color)] sm:text-[16px]">Whether you are seeking support for yourself or someone close to you, share your contact details. Our team can help explain the available services and consultation options.</p><form onSubmit={submit} className="mt-7 grid gap-3"><input name="name" required aria-label="Full Name" placeholder="Full Name" className="h-12 rounded-[10px] border border-[var(--primary)]/15 bg-white px-4 text-sm outline-none placeholder:text-[var(--body-color)] focus:border-[var(--primary)]" /><input name="phone" required type="tel" aria-label="Mobile Number" placeholder="Mobile Number" className="h-12 rounded-[10px] border border-[var(--primary)]/15 bg-white px-4 text-sm outline-none placeholder:text-[var(--body-color)] focus:border-[var(--primary)]" /><input name="email" required type="email" aria-label="Email ID" placeholder="Email ID" className="h-12 rounded-[10px] border border-[var(--primary)]/15 bg-white px-4 text-sm outline-none placeholder:text-[var(--body-color)] focus:border-[var(--primary)]" /><select name="preferredTime" required aria-label="Preferred Contact Time" defaultValue="" className="h-12 rounded-[10px] border border-[var(--primary)]/15 bg-white px-4 text-sm text-[var(--body-color)] outline-none focus:border-[var(--primary)]"><option value="" disabled>Preferred Contact Time</option><option>Morning</option><option>Afternoon</option><option>Evening</option></select><button type="submit" disabled={isSubmitting} className="mt-2 rounded-full bg-[var(--primary)] py-4 text-sm font-bold text-white shadow-[0_12px_25px_rgba(255,81,82,.22)] transition hover:bg-[var(--primary-dark)] disabled:opacity-60">{isSubmitting ? "Submitting..." : "Request a Confidential Callback"}</button></form><p className="mt-4 text-center text-[11px] leading-relaxed text-[var(--body-color)]">Your enquiry will be handled according to the centre&apos;s privacy and data-protection practices.</p></div>
        <div className="rounded-[20px] border border-[var(--primary)]/10 bg-white p-6 shadow-[0_12px_32px_rgba(255,81,82,.08)] sm:p-9 lg:p-10"><p className="text-xs font-bold uppercase tracking-[.18em] text-[var(--primary)]">Frequently Asked Questions</p><h2 className="mt-3 text-[28px] font-extrabold leading-[1.15] tracking-[-.04em] text-[var(--heading-color)] sm:text-[38px]">De-addiction Support FAQs</h2><div className="mt-6 divide-y divide-[var(--primary)]/10">{faqs.map(([question, answer], index) => <div key={question}><button type="button" onClick={() => setActiveFaq(activeFaq === index ? -1 : index)} className="flex w-full items-center gap-4 py-4 text-left"><span className="text-sm font-extrabold text-[var(--primary)]">{String(index + 1).padStart(2, "0")}</span><span className="flex-1 text-[14px] font-bold leading-snug text-[var(--heading-color)] sm:text-[15px]">{question}</span><span className="text-xl text-[var(--primary)]">{activeFaq === index ? "−" : "+"}</span></button>{activeFaq === index && <p className="pb-4 pl-9 pr-4 text-[13px] leading-[1.65] text-[var(--body-color)] sm:text-[14px]">{answer}</p>}</div>)}</div></div>
      </div>
    </section>
  );
}
