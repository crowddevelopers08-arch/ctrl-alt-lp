const stories = [
  {
    label: "A. Key Programme Focus Area",
    image: "/images/pain-management/back-pain.webp",
    title: "Back Pain Assessment",
    items: ["Understand the location and nature of discomfort.", "Review medical history and previous treatments.", "Evaluate movement and functional limitations."],
  },
  {
    label: "B. Key Programme Focus Area",
    image: "/images/pain-management/Knee-Pain.jpg",
    title: "Personalised Care Recommendations",
    items: ["Individualised care planning.", "Recommendations based on assessment.", "Appropriate referral when required."],
  },
  {
    label: "C. Key Programme Focus Area",
    image: "/images/pain-management/Cervical-Pain.jpeg",
    title: "Movement & Rehabilitation Support",
    items: ["Guided movement recommendations.", "Functional mobility support.", "Rehabilitation guidance, where available."],
  },
  {
    label: "Suggested Messaging",
    image: "/images/pain-management/Post-Stroke-Rehabilitation.jpg",
    title: "Explore Back Pain Management Options",
    items: ["Experiencing Persistent Back Pain?", "Get a Personalised Back Pain Assessment.", "Take a Step Towards Better Everyday Mobility."],
  },
];

export default function StorySection() {
  return (
    <section className="relative overflow-hidden bg-white py-6 lg:py-8">
      <div className="pointer-events-none absolute left-0 top-0 hidden h-24 w-full opacity-[0.045] lg:block" aria-hidden="true">
        <svg viewBox="0 0 1440 90" className="h-full w-full fill-none stroke-[#171313]" strokeWidth="2"><path d="M0 0v90l72-55V0m93 0v90l91-54L349 90V0m93 0v90l92-55 93 55V0m93 0v90l92-55 93 55V0m93 0v90l92-55 93 55V0m93 0v90l92-55 93 55V0m93 0v90l92-55 93 55V0" /></svg>
      </div>

      <div className="relative mx-auto mb-8 max-w-[900px] px-5 text-center sm:mb-12 sm:px-6 lg:mb-6">
        <h2 className="text-[24px] font-bold leading-[1.18] text-[var(--heading-color)] sm:text-[34px] lg:text-[42px]">Take the First Step Towards Better Back Health.</h2>
        <p className="mt-2 text-[14px] leading-[1.7] text-[var(--body-color)] sm:mt-3 sm:text-[16px]">Back pain can interfere with work, sleep, physical activity and everyday movement. Understanding the underlying cause is important when identifying suitable care and rehabilitation options.</p>
        <p className="mt-1 text-[14px] leading-[1.7] text-[var(--body-color)] sm:text-[16px]">At Sparsh, enquire about personalised approaches to back pain assessment and management.</p>
      </div>

      <div className="relative overflow-hidden">
        <div className="story-marquee-track flex w-max items-start gap-5 px-0 sm:gap-10 lg:gap-10" aria-label="Pain care stories">
          {[...stories, ...stories].map((story, index) => (
              <article
                key={`${story.title}-${index}`}
                className="group relative h-[360px] w-[300px] shrink-0 overflow-hidden rounded-[8px] text-left sm:h-[430px] sm:w-[420px] lg:h-[544px] lg:w-[507px]"
              >
                <img src={story.image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
                <div className="absolute inset-[12px] flex flex-col justify-center rounded-[8px] bg-[#4a1d09]/80 px-5 sm:inset-[20px] sm:px-10 lg:px-[68px]">
                    <span className="mb-3 w-fit rounded-full bg-[#ffb266] px-4 py-1.5 text-[11px] font-medium text-[#171313] sm:mb-4 sm:px-5 sm:py-2 sm:text-xs lg:text-sm">{story.label}</span>
                    <h2 className="max-w-[330px] font-serif text-[22px] font-bold leading-[1.1] text-white sm:text-[29px] lg:text-[36px]">{story.title}</h2>
                    <ul className="mt-3 max-w-[340px] space-y-2 text-[13px] leading-snug text-white/95 sm:mt-5 sm:space-y-2.5 sm:text-sm lg:text-[15px]">{story.items.map((item) => <li key={item} className="flex gap-2"><span aria-hidden="true" className="mt-0.5 shrink-0 text-xs leading-none text-[var(--accent)] sm:text-sm">★</span>{item}</li>)}</ul>
                    <a href="#appointment" className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-bold text-[#252525] sm:mt-7 sm:px-5 sm:py-3 sm:text-sm"><span className="sm:hidden">Book Your Consultation</span><span className="hidden sm:inline">Book Your Back Pain Consultation</span> <span className="text-base leading-none sm:text-lg">+</span></a>
                </div>
              </article>
          ))}
        </div>
      </div>
    </section>
  );
}
