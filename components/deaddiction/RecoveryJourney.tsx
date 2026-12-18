const steps = [
  { label: "A. Initial Assessment", title: "Initial Assessment", items: ["Understand individual concerns and recovery needs.", "Review relevant medical history.", "Assess the need for specialist medical care."] },
  { label: "B. Professional Recovery Guidance", title: "Professional Recovery Guidance", items: ["Discuss available treatment options.", "Understand individual recovery requirements.", "Develop an appropriate care pathway."] },
  { label: "C. Continued Recovery Support", title: "Continued Recovery Support", items: ["Follow-up consultations, where available.", "Recovery progress reviews.", "Family guidance, where available."] },
];

const suggestedMessages = ["Looking for Alcohol De-addiction Support?", "Take the First Step Towards Recovery.", "Professional Guidance for Alcohol Dependency.", "Explore Available Alcohol Recovery Programmes."];

export default function RecoveryJourney() {
  return (
    <section id="recovery" className="relative isolate overflow-hidden bg-[var(--secondary)] px-5 py-14 text-white sm:px-8 sm:py-20 lg:py-24">
      <img src="/images/weight-management-consultation-real-v2.jpg" alt="" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-[.05] grayscale" />
      <div className="absolute inset-0 -z-10 bg-[var(--secondary)]/95" />
      <div className="pointer-events-none absolute -left-28 bottom-0 h-[520px] w-[520px] rounded-full border-[70px] border-[var(--primary)]/20" />
      <div className="pointer-events-none absolute right-[-160px] top-12 h-[430px] w-[430px] rounded-full border-[54px] border-[var(--accent)]/20" />
      <div className="relative mx-auto max-w-[1180px]">
        <div className="mx-auto max-w-[980px] rounded-[18px] border border-[var(--accent)]/20 bg-white/[.06] px-5 py-7 text-center shadow-[0_12px_30px_rgba(0,0,0,.12)] sm:px-10 sm:py-9"><p className="text-xs font-bold uppercase tracking-[.18em] text-[var(--accent)]">Alcohol De-addiction Support</p><h2 className="!text-white mt-3 text-[28px] font-extrabold leading-[1.15] sm:text-[40px] lg:text-[46px]">Take the First Step Towards an Alcohol-Free Life.</h2><p className="mx-auto mt-4 max-w-[820px] text-[14px] leading-[1.7] text-white/90 sm:text-[16px]">Alcohol dependency can affect physical health, relationships and everyday responsibilities. Seeking professional support can help individuals understand their condition and explore appropriate treatment and recovery options.</p><p className="mx-auto mt-3 max-w-[820px] text-[14px] leading-[1.7] text-white/90 sm:text-[16px]">At Sparsh, enquire about the available alcohol de-addiction support services and the appropriate next steps for recovery.</p></div>
        <div className="mt-12 grid items-center gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-24">
          <div className="relative mx-auto w-[260px] sm:w-[310px] lg:w-[340px]">
            <div className="rounded-[38px] border-[10px] border-white/90 bg-[var(--light-bg)] p-3 shadow-[0_24px_45px_rgba(0,0,0,.35)] sm:rounded-[46px] sm:border-[13px]">
              <div className="mx-auto mb-5 h-1.5 w-16 rounded-full bg-[var(--body-color)]/30" />
              <div className="rounded-[25px] bg-gradient-to-br from-[var(--accent)]/55 via-[var(--light-bg)] to-[var(--primary)]/20 p-4 pb-8 sm:p-5">
                <div className="rounded-[18px] bg-white p-4 text-[var(--heading-color)] shadow-[0_8px_18px_rgba(0,0,0,.14)]"><div className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--primary)]/10 text-xl text-[var(--primary)]">♡</span><div><b className="block text-sm">Alcohol Recovery Care</b><small className="text-[10px] text-[var(--body-color)]">Confidential consultation</small></div></div><div className="mt-4 space-y-2 text-[10px] text-[var(--body-color)]"><p>✓ Professional guidance</p><p>✓ Personalised care pathway</p><p>✓ Continued recovery support</p></div><a href="#contact" className="mt-4 block w-full rounded-full bg-[var(--primary)] py-2.5 text-center text-[11px] font-bold text-white">REQUEST A CONSULTATION</a></div>
              </div>
              <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-[var(--body-color)]/30" />
            </div>
          </div>
          <ol className="space-y-4 sm:space-y-5">{steps.map((step, index) => <li key={step.title} className="grid grid-cols-[50px_1fr] gap-4 rounded-[16px] border border-[var(--accent)]/20 bg-white/[.07] p-4 shadow-[0_10px_24px_rgba(0,0,0,.1)] sm:grid-cols-[72px_1fr] sm:gap-5 sm:p-5"><span className="text-[46px] font-extrabold leading-none text-[var(--accent)] sm:text-[62px]">{index + 1}</span><div><p className="text-[10px] font-bold uppercase tracking-[.13em] text-[var(--accent)]">{step.label}</p><h3 className="!text-white mt-1 text-[20px] font-extrabold leading-tight sm:text-[25px]">{step.title}</h3><ul className="mt-3 space-y-1.5">{step.items.map((item) => <li key={item} className="flex gap-2 text-[13px] leading-relaxed text-white/90 sm:text-[14px]"><i className="not-italic text-[var(--primary)]">★</i>{item}</li>)}</ul></div></li>)}</ol>
        </div>
        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{suggestedMessages.map((message) => <p key={message} className="rounded-[12px] border border-white/15 bg-white/10 px-4 py-3 text-center text-[12px] font-bold leading-snug text-white">{message}</p>)}</div>
        <div className="mt-7 text-center"><a href="#callback" className="deaddiction-button">Request a Confidential Consultation</a></div>
      </div>
      <a href="#" aria-label="Back to top" className="absolute bottom-8 right-7 grid h-12 w-12 place-items-center rounded-full bg-[var(--accent)] text-xl text-white shadow-lg sm:right-10 sm:h-14 sm:w-14">⌃</a>
    </section>
  );
}
