const sellingPoints = [
  "Confidential Enquiry Process",
  "Individual Recovery Assessment",
  "Personalised Care Planning",
  "Professional Healthcare Guidance",
  "Follow-Up Support, Where Available",
  "Family Guidance, Where Available",
];

export default function RecoveryEnvironment() {
  return (
    <section id="recovery-support" className="relative overflow-hidden bg-[var(--light-bg)] px-5 py-4 sm:px-8 sm:py-8 lg:py-8">
      <div className="pointer-events-none absolute -left-28 top-10 h-72 w-72 rounded-full bg-[var(--primary)]/10" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full border-[48px] border-[var(--accent)]/25" />
      <div className="relative mx-auto max-w-[1440px]">
        <div className="text-center"><p className="text-xs font-bold uppercase tracking-[.18em] text-[var(--primary)]">Recovery Support at Sparsh</p><h2 className="mx-auto mt-[18px] max-w-[20em] text-2xl font-bold leading-[1.1] tracking-[-0.02em] text-[var(--heading-color)] sm:mt-[10px] sm:text-[32px] lg:whitespace-nowrap lg:text-[38px] 2xl:text-5xl">A Supportive Environment for Your Recovery Journey.</h2></div>
        <div className="-mx-5 mt-8 overflow-hidden sm:hidden" aria-label="Recovery support highlights"><div className="recovery-environment-marquee flex w-max gap-3 px-2">{[...sellingPoints, ...sellingPoints].map((point, index) => <article key={`${point}-${index}`} className="w-[230px] shrink-0 rounded-[14px] border border-[var(--primary)]/10 bg-white p-4 text-center shadow-[0_10px_24px_rgba(255,81,82,.08)]"><span className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-[var(--primary)]/10 text-xs font-extrabold text-[var(--primary)]">0{(index % sellingPoints.length) + 1}</span><h3 className="mt-3 text-[15px] font-bold leading-tight text-[var(--heading-color)]">{point}</h3></article>)}</div></div>
        <div className="mt-10 hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">{sellingPoints.map((point, index) => <article key={point} className="rounded-[14px] border border-[var(--primary)]/10 bg-white p-5 text-center shadow-[0_10px_24px_rgba(255,81,82,.08)]"><span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-[var(--primary)]/10 text-sm font-extrabold text-[var(--primary)]">0{index + 1}</span><h3 className="mt-4 text-[19px] font-bold leading-tight text-[var(--heading-color)] md:text-[20px]">{point}</h3></article>)}</div>
        <div className="mx-auto mt-8 max-w-[980px] rounded-[14px] border border-[var(--accent)]/35 bg-white px-5 py-5 text-center shadow-[0_10px_24px_rgba(23,19,19,.06)] sm:px-8"><p className="text-[14px] leading-[1.55] text-[var(--body-color)] md:text-[15px]">Doctor qualifications, relevant specialisations, programme facilities and current service availability are confirmed directly by the Sparsh healthcare team during your enquiry or consultation.</p></div>
        <div className="mt-7 text-center"><a href="#callback" className="deaddiction-button">Speak to Our Care Team</a></div>
      </div>
    </section>
  );
}
