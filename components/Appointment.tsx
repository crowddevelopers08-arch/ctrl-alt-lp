"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function Appointment() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [challenge, setChallenge] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

    setStatus("loading");

    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formName: "ctrl-alt-leads",
          source: "ctrl-alt-heal-sparsh",
          name: name.trim(),
          phone: phone.trim(),
          challenge: challenge.trim(),
          preferredTime,
          pageUrl: window.location.href,
        }),
      });

      const data = await res.json();
      if (data.success) {
        router.push("/thank-you");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section

      className="relative z-[1] bg-white max-lg:py-[30px]"
    >

      <div className="container">
        <div className="row gx-0 items-center justify-between max-lg:!flex max-lg:!flex-col max-lg:!flex-nowrap max-lg:!items-stretch">
          <div data-reveal data-reveal-delay="200" className="lg:w-5/12 w-full max-lg:!order-3 max-lg:!mb-6">
            <div
              className="relative min-h-[400px] lg:min-h-[730px] overflow-hidden lg:mb-0 mb-[30px] max-lg:!mb-0"
            >
              <div className="absolute top-0 left-0 w-full h-full z-[1]">
                <img
                  src="/images/weight-management-nutrition-consultation.jpg"
                  alt="Dietitian preparing a personalised weight management meal plan"
                  className="w-full h-full xl:object-contain object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full mb-[30px] max-lg:!contents">
            <div className="mb-5 sm:mb-[30px] max-lg:!contents">
              <span data-reveal data-reveal-delay="0" className="subtitle-badge max-lg:!order-1 max-lg:!self-start max-lg:!mb-3">Consultation</span>
              <h2 data-reveal data-reveal-delay="100" className="text-2xl sm:text-[32px] lg:text-[38px] 2xl:text-[42px] font-bold capitalize leading-[1.3] max-lg:!order-2 max-lg:!mb-5">
                Let&apos;s Understand Your Health Goals.
              </h2>
              <p className="text-sm sm:text-base xl:text-lg font-normal leading-[1.6] mt-3 max-lg:!order-4 max-lg:!mt-0 max-lg:!mb-5">
                Share a few details with us. Our team will contact you to help you understand the available weight management consultation and programme options.
              </p>
            </div>

            <form id="appointment" onSubmit={handleSubmit} data-reveal data-reveal-delay="300" className="scroll-mt-5 max-lg:!order-5 max-lg:!w-full">
                <div className="row">
                  {/* Full Name */}
                  <div className="sm:w-1/2 w-full mb-[30px]">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="py-[15px] text-lg text-[var(--body-color)] border-b-2 border-[var(--body-color)] w-full outline-none focus:border-[var(--primary)] transition-colors bg-transparent placeholder:text-[var(--body-color)]/40"
                      />
                    </div>
                  </div>

                  {/* Mobile Number */}
                  <div className="sm:w-1/2 w-full mb-[30px]">
                    <div className="relative">
                      <input
                        type="tel"
                        placeholder="Mobile Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        className="py-[15px] text-lg text-[var(--body-color)] border-b-2 border-[var(--body-color)] w-full outline-none focus:border-[var(--primary)] transition-colors bg-transparent placeholder:text-[var(--body-color)]/40"
                      />
                    </div>
                  </div>

                  {/* Challenge */}
                  <div className="w-full mb-[30px]">
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="What is the current challenge you are facing in weight loss?"
                        value={challenge}
                        onChange={(e) => setChallenge(e.target.value)}
                        required
                        className="py-[15px] text-lg text-[var(--body-color)] border-b-2 border-[var(--body-color)] w-full outline-none focus:border-[var(--primary)] transition-colors bg-transparent placeholder:text-[var(--body-color)]/40"
                      />
                    </div>
                  </div>

                  {/* Preferred Contact Time */}
                  <div className="w-full mb-[50px]">
                    <div className="relative">
                      <select
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="py-4 text-lg text-[var(--body-color)] border-b-2 border-[var(--body-color)] w-full outline-none focus:border-[var(--primary)] transition-colors bg-transparent appearance-none cursor-pointer"
                      >
                        <option value="">Preferred Contact Time</option>
                        <option value="Morning (9 AM – 12 PM)">Morning (9 AM – 12 PM)</option>
                        <option value="Afternoon (12 PM – 3 PM)">Afternoon (12 PM – 3 PM)</option>
                        <option value="Evening (3 PM – 6 PM)">Evening (3 PM – 6 PM)</option>
                        <option value="Any Time">Any Time</option>
                      </select>
                      <svg className="absolute right-0 top-1/2 -translate-y-1/2 h-4 w-4 text-[var(--body-color)] pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </div>
                  </div>

                  {status === "error" && (
                    <div className="w-full mb-4">
                      <p className="text-red-500 text-sm">Something went wrong. Please try again.</p>
                    </div>
                  )}

                  {/* Submit */}
                  <div className="w-full">
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="btn-gradient sm:btn-gradient-lg w-full sm:w-auto justify-center disabled:opacity-60"
                    >
                      {status === "loading" ? (
                        "Submitting..."
                      ) : (
                        <>
                          <span className="hidden sm:inline">Get a Consultation Callback</span>
                          <span className="sm:hidden">Book Your Consultation</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </form>
          </div>
        </div>
      </div>
    </section>
  );
}
