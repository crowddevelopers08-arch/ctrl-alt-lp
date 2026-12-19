const faqs = [
  {
    question: "Does Sparsh offer residential wellness programmes?",
    answer: "Yes. Enquire about residential options where you can stay and experience Ayurvedic wellness.",
  },
  {
    question: "Can I stay at the facility during my wellness programme?",
    answer: "Residential accommodation options can be discussed based on availability and programme suitability.",
  },
  {
    question: "Are the wellness experiences personalised?",
    answer: "Yes. Recommendations are based on individual assessment and requirements.",
  },
  {
    question: "Are the therapies comfortable?",
    answer: "Your comfort is an important consideration. Suitable therapies and procedures can be discussed during consultation.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="relative overflow-hidden bg-[var(--light-bg)] px-4 py-10 sm:px-6 sm:py-16 lg:py-8">
      <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-[var(--primary)]/10" />
      <div className="absolute -right-28 bottom-10 h-80 w-80 rounded-full bg-[var(--accent)]/10" />

      <div className="relative mx-auto grid max-w-6xl gap-7 sm:gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="relative min-h-[260px] overflow-hidden rounded-tl-[34px] rounded-br-[34px] bg-[var(--secondary)] shadow-[0_18px_42px_rgba(0,0,0,0.18)] sm:min-h-[430px] sm:rounded-tl-[52px] sm:rounded-br-[52px] sm:shadow-[0_24px_60px_rgba(0,0,0,0.2)]">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: "url('/images/generic/ayurvedic-treatment.jpg')" }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--secondary)]/74 via-[var(--secondary)]/18 to-transparent" />
          <div className="absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-6 sm:right-6">
            <p className="inline-flex w-fit rounded-full bg-[var(--accent)]/15 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white shadow-[0_8px_24px_rgba(0,0,0,0.28)] ring-1 ring-white/15 backdrop-blur-sm sm:px-4 sm:text-[12px] sm:tracking-[0.24em]">
              Your Questions Answered
            </p>
            <h2 className="mt-2 max-w-md font-serif text-[28px] font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-[32px] lg:text-[38px]">
              Clear answers before you begin.
            </h2>
          </div>
        </div>

        <div>
          <div className="mb-5 flex items-end justify-between gap-5 border-b border-[var(--secondary)]/16 pb-4 sm:mb-8 sm:pb-6">
            <h2 className="font-serif text-[28px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--secondary)] sm:text-[32px] lg:text-[38px] xl:text-[44px]">
              Frequently Asked <span className="text-[var(--primary)]">Questions</span>
            </h2>
          </div>

          <div className="space-y-3 sm:space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="grid grid-cols-[30px_1fr] gap-3 border-b border-[var(--secondary)]/12 pb-3 sm:grid-cols-[42px_1fr] sm:gap-4 sm:pb-4"
              >
                <span className="pt-1 text-xs font-extrabold text-[var(--primary)] sm:text-sm">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-serif text-[16px] font-bold leading-tight text-[var(--secondary)] sm:text-[19px]">
                    {faq.question}
                  </h3>
                  <p className="mt-1.5 text-[14px] font-medium leading-[1.6] text-[var(--body-color)] sm:mt-2 sm:text-[16px] sm:leading-[1.75]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <a
            href="#contact"
            className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-[var(--primary)] px-6 py-3.5 text-[14px] font-bold text-white transition hover:bg-[var(--primary-dark)] sm:mt-8 sm:w-auto"
          >
            Book Your Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
