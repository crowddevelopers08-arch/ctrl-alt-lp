const faqs = [
  { question: "What types of pain conditions can I consult Sparsh for?", answer: "Enquiries are accepted for back pain, knee pain, cervical pain and post-stroke rehabilitation, subject to available clinical services." },
  { question: "Do I need a prior medical report?", answer: "Previous medical reports and investigation records can help during the consultation, if available." },
  { question: "Are treatment recommendations personalised?", answer: "Care recommendations should be based on individual assessment, medical history and clinical requirements." },
  { question: "Is post-stroke rehabilitation available?", answer: "Contact the healthcare team to confirm the available rehabilitation services and suitability for the patient." },
  { question: "Can I consult for long-standing pain?", answer: "Yes. You can enquire about an assessment for persistent pain and discuss suitable care options with the healthcare team." },
  { question: "How can I book a consultation?", answer: "Submit the enquiry form or contact the Sparsh team directly." },
];

export default function PainFaq() {
  return (
    <section className="relative overflow-hidden bg-[var(--light-bg)] px-4 py-10 sm:px-8 sm:py-14 lg:py-8">
      <div className="pointer-events-none absolute -left-20 top-12 h-64 w-64 rounded-full border-[28px] border-[var(--primary)]/10" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-20 bottom-10 h-72 w-72 rounded-full border-[28px] border-[var(--accent)]/20" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true"><svg viewBox="0 0 1440 700" className="h-full w-full fill-none stroke-[var(--primary)]" strokeWidth="1.5"><path d="M0 92h270l70 70h300l90-90h300l92 92h328M0 540h170l75-75h270l90 90h300l80-80h455" /></svg></div>
      <div className="relative mx-auto max-w-[1280px]">
        <div className="mx-auto mb-7 max-w-[760px] text-center sm:mb-10 lg:mb-12">
          <p className="mb-2 text-[11px] font-bold uppercase tracking-[.18em] text-[var(--primary)] sm:mb-3 sm:text-xs">Helpful Information</p>
          <h2 className="text-[22px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--heading-color)] sm:text-[32px] lg:text-[42px]">Frequently Asked Questions – Pain Management</h2>
        </div>

        <div className="grid gap-3 sm:gap-4 md:grid-cols-2 md:gap-5">
          {faqs.map((faq, index) => (
            <details key={faq.question} className="group rounded-[8px] border border-[var(--primary)]/10 bg-white p-4 shadow-[0_10px_24px_rgba(255,81,82,0.06)] sm:rounded-[10px] sm:p-6" open={index === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-3 text-[14px] font-bold leading-[1.45] text-[var(--heading-color)] sm:gap-5 sm:text-[17px]">
                <span><span className="mr-1.5 text-[var(--primary)] sm:mr-2">Q{index + 1}.</span>{faq.question}</span>
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--light-bg)] text-lg font-medium leading-none text-[var(--primary)] transition-transform group-open:rotate-45 sm:h-6 sm:w-6 sm:text-xl">+</span>
              </summary>
              <p className="mt-3 border-t border-[var(--primary)]/10 pt-3 text-[13px] leading-[1.7] text-[var(--body-color)] sm:mt-4 sm:pt-4 sm:text-[15px]">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
