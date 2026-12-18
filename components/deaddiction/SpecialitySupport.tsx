const supportAreas = [
  { title: "Guidance for Family Members", text: "", icon: "/images/deaddiction/ctrlalt-icon-1.png", position: "lg:left-0 lg:top-[17%]" },
  { title: "Understanding Addiction & Recovery", text: "", icon: "/images/deaddiction/ctrlalt-icon-2.png", position: "lg:left-[4%] lg:top-[48%]" },
  { title: "Professional Consultation Support", text: "", icon: "/images/deaddiction/ctrlalt-icon-3.png", position: "lg:left-[16%] lg:bottom-[9%]" },
  { title: "Recovery Planning Discussions", text: "", icon: "/images/deaddiction/ctrlalt-icon-4.png", position: "lg:right-0 lg:top-[17%]" },
  { title: "Continued Family Guidance", text: "", icon: "/images/deaddiction/ctrlalt-icon-5.png", position: "lg:right-[4%] lg:top-[48%]" },
  { title: "Speak to Our Care Team", text: "", icon: "/images/deaddiction/ctrlalt-icon-6.png", position: "lg:right-[16%] lg:bottom-[9%]" },
];

export default function SpecialitySupport() {
  return (
    <section id="programmes" className="relative overflow-hidden bg-[#fffdfb] px-4 py-5 sm:px-8 sm:py-20 lg:min-h-0 lg:py-8">
      <div className="pointer-events-none absolute inset-0 opacity-[.07] [background-image:radial-gradient(var(--secondary)_0.7px,transparent_0.7px)] [background-size:7px_7px]" />
      <div className="pointer-events-none absolute -right-20 top-0 h-80 w-80 rounded-full border-[40px] border-[var(--primary)]/10" />
      <div className="relative mx-auto max-w-[1450px]">
        <div className="text-center"><span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.18em] text-[var(--primary)]"><i className="text-xl not-italic">♡</i> Family &amp; Caregiver Support</span><h2 className="mx-auto mt-[8px] max-w-[20em] text-2xl font-bold leading-[1.1] tracking-[-0.02em] text-[var(--heading-color)] sm:mt-[10px] sm:text-[32px] lg:text-[38px] 2xl:text-5xl">Supporting Recovery Begins With Understanding.</h2><p className="mx-auto mt-4 max-w-[820px] text-[14px] leading-[1.55] text-[var(--body-color)] md:text-[15px]">Addiction can also affect family members and caregivers. Understanding the recovery process and knowing how to seek appropriate professional guidance can help families take informed next steps.</p></div>
        <div className="relative mx-auto mt-5 min-h-0 max-w-[1360px] sm:min-h-[730px] lg:mt-0 lg:min-h-[650px]">
          <div className="relative z-10 mx-auto flex h-[310px] w-full max-w-[280px] items-end justify-center sm:h-[630px] sm:w-[440px] sm:max-w-none lg:absolute lg:left-1/2 lg:top-0 lg:h-[650px] lg:w-[500px] lg:-translate-x-1/2"><div className="absolute left-1/2 top-[10%] h-[190px] w-[190px] -translate-x-1/2 rounded-full border-[2px] border-[var(--secondary)]/20 sm:h-[350px] sm:w-[350px]" /><div className="absolute left-[19%] top-[17%] h-[180px] w-[180px] rotate-[25deg] rounded-full border-[4px] border-[var(--secondary)]/35 sm:h-[340px] sm:w-[340px]" /><img src="/images/deaddiction-recovery-support.png" alt="Individual receiving compassionate recovery support" className="relative z-10 h-full w-full object-contain" /></div>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-7 sm:grid-cols-2 sm:gap-5 lg:mt-0 lg:block">{supportAreas.map((area) => <article key={area.title} className={`relative z-20 rounded-2xl border border-[var(--primary)]/10 bg-white px-4 py-5 text-center shadow-[0_10px_25px_rgba(23,19,19,.06)] sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:shadow-none lg:absolute lg:w-[290px] ${area.position}`}><span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[var(--primary)] p-2.5 shadow-[0_10px_22px_rgba(255,81,82,.22)] sm:h-[72px] sm:w-[72px] sm:p-3"><img src={area.icon} alt="" className="h-full w-full object-contain brightness-0 invert" /></span><h3 className="mt-3 text-[17px] font-bold leading-tight text-[var(--heading-color)] sm:mt-4 sm:text-[19px] md:text-[20px]">{area.title}</h3><p className="mx-auto mt-[8px] max-w-[250px] text-[14px] leading-[1.55] text-[var(--body-color)] md:text-[15px]">{area.text}</p></article>)}</div>
        </div>
      </div>
    </section>
  );
}
