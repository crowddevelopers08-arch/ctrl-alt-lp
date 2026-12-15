const conditionGroups = [
  {
    label: "A. Key Programme Focus Area",
    title: "Cervical Assessment",
    items: ["Neck mobility evaluation.", "Assessment of discomfort and stiffness.", "Review of relevant medical history."],
    image: "/images/pain-management/Cervical-Assessment.webp",
  },
  {
    label: "B. Key Programme Focus Area",
    title: "Posture & Movement Guidance",
    items: ["Posture-related assessment.", "Everyday movement recommendations.", "Guidance on activity modifications."],
    image: "/images/pain-management/Posture-Movement-Guidance.jpg",
  },
  {
    label: "C. Key Programme Focus Area",
    title: "Rehabilitation Support",
    items: ["Personalised rehabilitation recommendations.", "Mobility-focused support.", "Follow-up care, where available."],
    image: "/images/pain-management/Rehabilitation-Support-1.webp",
  },
];

const suggestedMessaging = [
  "Experiencing Neck Stiffness?",
  "Get Professional Cervical Pain Guidance.",
  "Explore Personalised Neck Pain Management.",
  "Take the First Step Towards Better Neck Mobility.",
];

export default function ConditionsTreat() {
  return (
    <section id="conditions" className="relative overflow-hidden bg-[var(--light-bg)] px-4 py-9 font-sans sm:px-6 sm:py-12 lg:py-8">
      <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-[var(--primary)]/10" />
      <div className="absolute -right-28 bottom-10 h-80 w-80 rounded-full bg-[var(--accent)]/15" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-3 text-center sm:mb-6">
          {/* <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--primary)] sm:mb-3 sm:text-[13px] sm:tracking-[0.18em]">Cervical Pain Care</p> */}
          <h2 className="mx-auto max-w-4xl text-[24px] font-bold leading-[1.15] tracking-[-0.02em] text-[var(--heading-color)] sm:text-[32px] xl:text-[42px]">Don&apos;t Let Neck Pain Affect Your Daily Routine.</h2>
          <p className="mx-auto mt-2 max-w-5xl text-[13px] font-medium leading-[1.7] text-[var(--body-color)] sm:mt-4 sm:text-base xl:text-lg">Neck stiffness, cervical discomfort and restricted movement can interfere with your work, sleep and everyday activities. Explore personalised cervical pain assessment and management options at Sparsh Integrative Medical Centre.</p>
          {/* <p className="mx-auto mt-1 max-w-2xl text-[13px] font-medium leading-[1.7] text-[var(--body-color)] sm:text-base xl:text-lg"></p> */}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 md:gap-6">
          {conditionGroups.map((group) => (
            <article key={group.title} className="group overflow-hidden rounded-[10px] border border-[var(--primary)]/10 bg-white shadow-[0_14px_32px_rgba(255,81,82,0.1)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_56px_rgba(255,81,82,0.16)] sm:shadow-[0_18px_42px_rgba(255,81,82,0.12)]">
              <div className="relative h-32 bg-cover bg-center sm:h-48" style={{ backgroundImage: `url(${group.image})` }}>
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--secondary)]/90 via-[var(--secondary)]/15 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5"><p className="mb-1 text-[10px] font-bold uppercase tracking-[.13em] text-[var(--accent)] sm:text-xs">{group.label}</p><h3 className="text-[18px] font-bold leading-tight text-white sm:text-[25px]">{group.title}</h3></div>
              </div>

              <div className="p-4 sm:p-6">
                <ul className="space-y-2.5 sm:space-y-3">
                  {group.items.map((item) => <li key={item} className="flex items-center gap-2 rounded-[8px] bg-[var(--light-bg)] px-2.5 py-2 text-[13px] font-semibold leading-tight text-[var(--heading-color)] transition group-hover:bg-[color-mix(in_srgb,var(--accent)_18%,white)] sm:gap-3 sm:rounded-[10px] sm:px-4 sm:py-3 sm:text-[15px]"><span aria-hidden="true" className="shrink-0 text-xs leading-none text-[var(--primary)] sm:text-sm">★</span>{item}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-5 rounded-[10px] border border-[var(--primary)]/10 bg-white p-4 shadow-[0_14px_32px_rgba(255,81,82,0.08)] sm:mt-8 sm:p-7">
          <p className="mb-3 text-center text-[11px] font-bold uppercase tracking-[.16em] text-[var(--primary)] sm:mb-4 sm:text-xs">Suggested Messaging</p>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4">
            {suggestedMessaging.map((message) => <p key={message} className="flex items-center gap-2 rounded-full bg-[var(--light-bg)] px-3 py-2.5 text-[13px] font-bold text-[var(--heading-color)] sm:px-4 sm:py-3 sm:text-sm"><span aria-hidden="true" className="shrink-0 text-xs leading-none text-[var(--accent)] sm:text-sm">★</span>{message}</p>)}
          </div>
          <div className="mt-5 text-center sm:mt-6"><a href="#appointment" className="pain-button inline-block px-6 py-3.5 text-[15px] font-semibold sm:px-7 sm:py-4 sm:text-base"><span className="sm:hidden">Book Your Consultation</span><span className="hidden sm:inline">Book Your Cervical Pain Consultation</span></a></div>
        </div>
      </div>
    </section>
  );
}
