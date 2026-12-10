const IMG_BASE = "https://clinicmaster.dexignzone.com/tailwind/demo/fatloss";

const reasons = [
  {
    title: "Consistency Programs",
    desc: "Our programs ensure long-term success with personalized check-ins and adjustments.",
  },
  {
    title: "Trusted Expertise",
    desc: "Our experienced doctors & specialists help to achieve & maintain your weight loss goals.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="pt-10 sm:pt-[50px] md:pt-[70px] 2xl:pt-[100px] pb-5 md:pb-10 2xl:pb-[70px] bg-[var(--light-bg)] relative z-[1]">
      <div className="container">
        <div className="row items-center">
          {/* Left Content */}
          <div className="lg:w-1/2 w-full mb-[30px] lg:pr-6">
            <div className="mb-5 sm:mb-[30px]">
              <span className="subtitle-badge">Why Choose Us</span>
              <h2 className="text-2xl sm:text-[32px] lg:text-[38px] 2xl:text-[42px] font-bold capitalize leading-[1.3] mb-0">
                Experience Real Results with Unmatched Support
              </h2>
              <p className="mb-6 md:mb-12 font-semibold text-lg text-[var(--primary)] mt-3">
                Real Results, Real Support – The Trusted Choice for Patients.
              </p>
            </div>

            <ul>
              {reasons.map((reason) => (
                <li
                  key={reason.title}
                  className="py-5 pr-2 pl-20 sm:pl-[120px] relative rounded-2xl bg-white mb-5"
                  style={{
                    boxShadow: "0 0 40px rgba(25, 62, 116, 0.07)",
                  }}
                >
                  {/* Icon circle */}
                  <div
                    className="absolute left-2.5 sm:left-6 top-5 w-14 h-14 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-white text-3xl"
                    style={{
                      background:
                        "var(--gradient-primary)",
                    }}
                  >
                    <i className="fa-solid fa-shield-heart" />
                  </div>
                  <h6 className="text-xl mb-[5px] font-bold">{reason.title}</h6>
                  <p className="mb-0 text-[var(--heading-color)]">
                    {reason.desc}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Images */}
          <div className="lg:w-1/2 w-full mb-4">
            <div className="xl:pl-[110px] sm:pl-[50px]">
              <div className="flex items-center relative h-[350px] sm:h-[520px] lg:h-auto">
                <img
                  src={`${IMG_BASE}/images/about/img1.webp`}
                  alt="Why Choose Us"
                  className="w-full h-full object-cover rounded-3xl"
                />
                <img
                  src={`${IMG_BASE}/images/about/img2.webp`}
                  alt="Why Choose Us"
                  className="absolute -bottom-2.5 md:-bottom-10 left-0 md:-left-[60px] w-[150px] h-[180px] xl:w-[210px] xl:h-[210px] border-[5px] border-white rounded-3xl object-cover"
                  style={{
                    boxShadow: "0px 15px 50px rgba(0,21,53,0.1)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
