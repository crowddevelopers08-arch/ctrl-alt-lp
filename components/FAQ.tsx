"use client";
import { useState } from "react";

const IMG_BASE = "https://clinicmaster.dexignzone.com/tailwind/demo/fatloss";

const faqItems = [
  {
    question: "Is the weight management programme personalised?",
    answer:
      "Yes. Recommendations should be based on individual health assessments, lifestyle and personal goals.",
  },
  {
    question: "Is the programme available for both men and women?",
    answer:
      "Yes. Sparsh offers weight management enquiries for both male and female participants, subject to the available programme.",
  },
  {
    question: "Does the programme include nutrition guidance?",
    answer:
      "Enquire with our team about available nutrition and dietary consultation services.",
  },
  {
    question: "How long does the weight management programme take?",
    answer:
      "Programme duration depends on individual needs, goals and the recommended care plan.",
  },
  {
    question: "Can I book an initial consultation before enrolling?",
    answer:
      "Yes. Submit your details to enquire about an initial consultation.",
  },
  {
    question: "Will I receive regular progress assessments?",
    answer:
      "Progress monitoring can be discussed with the healthcare team based on the programme selected.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(1);

  return (
    <section
      id="faq"
      className="py-[60px] sm:py-[80px] lg:py-[60px] 2xl:py-[80px] bg-[var(--light-bg)] bg-cover"
      style={{
        backgroundImage: `url(${IMG_BASE}/images/background/pattern1.png)`,
      }}
    >
      <div className="container">
        <div
          data-reveal data-reveal-delay="0"
          className="bg-white rounded-[20px] lg:rounded-[24px] overflow-hidden flex flex-col lg:flex-row"
          // style={{ boxShadow: "0 25px 60px rgba(0,0,0,0.25)" }}
        >
          <div className="lg:w-[42%] w-full relative min-h-[300px] sm:min-h-[400px] lg:min-h-0 max-lg:!order-3">
            <img
              src="/images/faq-image.webp"
              alt="Consultation"
              className="w-full h-full object-cover absolute inset-0"
            />
          </div>

          <div className="lg:w-[58%] w-full px-6 py-10 sm:px-10 sm:py-10 lg:px-12 lg:py-12 xl:px-[60px] xl:py-[56px] max-lg:!contents">
            {/* <span className="subtitle-badge max-lg:!order-1 max-lg:!px-6 max-lg:!pt-6 max-lg:!self-start max-lg:!mb-3">FAQS</span> */}

            <h2
              className="text-[28px] sm:text-[34px] lg:text-[38px] xl:text-[42px] font-bold leading-[1.15] mb-8 max-sm:pt-5 lg:mb-10 text-[var(--heading)] max-lg:!order-2 max-lg:!px-6 max-lg:!mb-6"
            >
              Frequently Asked
              <br />
              Questions
            </h2>

            <div className="max-lg:!order-4 max-lg:!px-6 max-lg:!pt-6 max-lg:!pb-6">
              {faqItems.map((item, index) => (
                <div
                  key={index}
                  className={`border-t border-[var(--heading)]/10 ${index === faqItems.length - 1 ? "border-b" : ""}`}
                >
                  <button
                    onClick={() =>
                      setOpenIndex(openIndex === index ? null : index)
                    }
                    className="w-full flex items-center justify-between py-[18px] lg:py-5 text-left cursor-pointer"
                  >
                    <span
                      className="text-[15px] sm:text-base font-semibold pr-4 leading-snug text-[var(--heading)]"
                    >
                      {item.question}
                    </span>
                    <span
                      className="text-xl flex-shrink-0 w-6 h-6 flex items-center justify-center font-light text-[var(--primary)]"
                    >
                      {openIndex === index ? "−" : "+"}
                    </span>
                  </button>

                  <div
                    className="overflow-hidden transition-all duration-300 ease-in-out"
                    style={{
                      maxHeight:
                        openIndex === index && item.answer ? "200px" : "0px",
                      opacity: openIndex === index && item.answer ? 1 : 0,
                    }}
                  >
                    <div className="pb-5 pr-10">
                      <p
                        className="text-sm leading-[1.7] text-[var(--body)]"
                      >
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
