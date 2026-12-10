"use client";

const IMG_BASE = "https://clinicmaster.dexignzone.com/tailwind/demo/fatloss";

export default function Appointment() {
  return (
    <section
      id="appointment"
      className="relative z-[1] bg-[var(--light-bg)]"
    >
      {/* "APPOINTMENT" watermark text */}
      <span className="absolute -top-4 2xl:-top-5 right-0 font-bold text-7xl xl:text-[100px] 2xl:text-[130px] -z-[1] uppercase text-white leading-none hidden lg:block">
        appointment
      </span>

      <div className="container">
        <div className="row gx-0 items-center justify-between">
          {/* Left Image */}
          <div className="lg:w-5/12 w-full">
            <div
              className="relative min-h-[400px] lg:min-h-[890px] overflow-hidden lg:mb-0 mb-[30px]"
              style={{
                background:
                  "linear-gradient(283.59deg, rgba(255, 178, 102, 0.32) 3.37%, rgba(255, 244, 235, 0.9) 89.82%)",
              }}
            >
              <div
                className="absolute top-0 left-0 w-full h-full z-0 opacity-80"
                style={{
                  background:
                    "linear-gradient(0deg, rgba(255, 255, 255, 0.7), rgba(255, 255, 255, 0.7)), var(--gradient-primary-180)",
                }}
              />
              <div className="absolute top-0 left-0 w-full h-full z-[1]">
                <img
                  src={`${IMG_BASE}/images/appointment/1.png`}
                  alt="Appointment"
                  className="w-full h-full xl:object-contain object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:w-1/2 w-full mb-[30px]">
            <div className="mb-5 sm:mb-[30px]">
              <span className="subtitle-badge">Appointment</span>
              <h2 className="text-2xl sm:text-[32px] lg:text-[38px] 2xl:text-[42px] font-bold capitalize leading-[1.3]">
                Make An Appointment Apply For Treatment
              </h2>
            </div>

            <form>
              <div className="row">
                {/* Name */}
                <div className="sm:w-1/2 w-full mb-[30px]">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="py-[15px] text-lg text-[var(--body-color)] border-b-2 border-[var(--body-color)] w-full outline-none focus:border-[var(--primary)] transition-colors bg-transparent placeholder:text-[var(--body-color)]/40"
                    />
                    <label className="absolute left-0 top-[15px] text-lg text-[var(--primary)] transition-all duration-300 pointer-events-none opacity-0">
                      Your Name*
                    </label>
                  </div>
                </div>

                {/* Email */}
                <div className="sm:w-1/2 w-full mb-[30px]">
                  <div className="relative">
                    <input
                      type="email"
                      placeholder="Your Email"
                      className="py-[15px] text-lg text-[var(--body-color)] border-b-2 border-[var(--body-color)] w-full outline-none focus:border-[var(--primary)] transition-colors bg-transparent placeholder:text-[var(--body-color)]/40"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="sm:w-1/2 w-full mb-[30px]">
                  <div className="relative">
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      className="py-[15px] text-lg text-[var(--body-color)] border-b-2 border-[var(--body-color)] w-full outline-none focus:border-[var(--primary)] transition-colors bg-transparent placeholder:text-[var(--body-color)]/40"
                    />
                  </div>
                </div>

                {/* Select */}
                <div className="sm:w-1/2 w-full mb-[30px]">
                  <div className="relative">
                    <select className="py-4 text-lg text-[var(--body-color)] border-b-2 border-[var(--body-color)] w-full outline-none focus:border-[var(--primary)] transition-colors bg-transparent appearance-none cursor-pointer">
                      <option value="subject">Subject</option>
                      <option value="Lean & Fit">Lean & Fit</option>
                      <option value="Shred Mode">Shred Mode</option>
                      <option value="Sculpt Your Body">Sculpt Your Body</option>
                      <option value="Cut the Fat">Cut the Fat</option>
                    </select>
                    <i className="fa-solid fa-chevron-down absolute right-0 top-1/2 -translate-y-1/2 text-[var(--body-color)]" />
                  </div>
                </div>

                {/* Message */}
                <div className="w-full mb-[50px]">
                  <div className="relative">
                    <textarea
                      rows={4}
                      placeholder="Message"
                      className="py-4 text-lg text-[var(--body-color)] border-b-2 border-[var(--body-color)] w-full outline-none focus:border-[var(--primary)] transition-colors bg-transparent placeholder:text-[var(--body-color)]/40 resize-none"
                    />
                  </div>
                </div>

                {/* Submit */}
                <div className="w-full">
                  <button type="submit" className="btn-gradient btn-gradient-lg">
                    Submit Now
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
