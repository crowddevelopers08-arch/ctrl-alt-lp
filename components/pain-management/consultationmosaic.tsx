export default function ConsultationMosaic() {
  return (
    <section className="relative overflow-hidden bg-[#fafafa] py-0 lg:py-0">
      <div className="pointer-events-none absolute inset-0 opacity-[0.035]" aria-hidden="true">
        <svg viewBox="0 0 1800 800" className="h-full w-full fill-none stroke-[var(--secondary)]" strokeWidth="2"><path d="M35 0v132l95 55 95-55V0m-95 187v150l95 55 95-55V185m-95 152v170l95 55 95-55V337M1190 0c0 90 130 46 130 137 0 70-100 70-100 140 0 62 86 62 86 124m178-401c0 95-100 64-100 144 0 72 114 54 114 139 0 68-76 84-76 154" /></svg>
      </div>

      <div className="relative mx-auto max-w-[900px] px-5 pb-2 pt-6 text-center sm:px-6 sm:pt-8 lg:pb-2 lg:pt-4">
        <h2 className="text-[24px] font-bold leading-[1.18] text-[var(--heading-color)] sm:text-[34px] lg:text-[42px]">Make Everyday Movement More Comfortable With the Right Care.</h2>
        <p className="mt-2 text-[14px] leading-[1.7] text-[var(--body-color)] sm:mt-3 sm:text-[16px]">Knee discomfort can make simple activities such as walking, standing and climbing stairs challenging.</p>
        <p className="mt-1 text-[14px] leading-[1.7] text-[var(--body-color)] sm:text-[16px]">Get an individual assessment and explore suitable knee pain management and rehabilitation options based on your condition.</p>
      </div>

      <div className="relative mx-auto hidden h-[820px] max-w-[1850px] lg:block">
        <a href="#appointment" className="pain-button absolute left-[4.2%] top-[130px] inline-flex px-7 py-4 text-center text-lg font-medium">Book Appointment</a>

        <article className="absolute left-[21.9%] top-[42px] h-[367px] w-[34.2%] overflow-hidden bg-[#171313]">
          <img src="/images/pain-management/Knee-Assessment.jpg" alt="Knee assessment consultation" className="h-full w-full object-cover opacity-90" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171313]/95 via-[#171313]/55 to-transparent px-9 pb-9 pt-24 text-white">
            <h2 className="font-serif text-[31px] leading-tight text-[var(--accent)]">Knee Assessment</h2>
            <ul className="mt-4 space-y-2 font-serif text-[18px] leading-[1.4] text-white/95"><li className="flex gap-3"><span aria-hidden="true" className="mt-1 shrink-0 text-sm leading-none text-[var(--primary)]">★</span>Evaluate knee discomfort.</li><li className="flex gap-3"><span aria-hidden="true" className="mt-1 shrink-0 text-sm leading-none text-[var(--primary)]">★</span>Assess movement and mobility.</li><li className="flex gap-3"><span aria-hidden="true" className="mt-1 shrink-0 text-sm leading-none text-[var(--primary)]">★</span>Review medical history and previous treatments.</li></ul>
          </div>
        </article>

        <article className="absolute left-[57.5%] top-[117px] h-[292px] w-[22.4%] bg-[var(--accent)] px-10 py-9 text-[var(--secondary)]">
          {/* <p className="text-[84px] font-light leading-[.82]">30+</p> */}
          <h2 className="mt-7 font-serif text-[30px] leading-tight ">Knee Care Support</h2>
          <p className="mt-4 max-w-[300px] font-serif text-[19px] leading-[1.45]">Supporting more comfortable movement and everyday mobility.</p>
        </article>

        <article className="absolute left-[1.5%] top-[246px] h-[455px] w-[19.1%] overflow-hidden bg-[#171313]">
          <img src="/images/pain-management/Personalised.jpg" alt="Personalised knee pain management" className="h-full w-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--secondary)] via-[#171313]/90 to-transparent px-9 pb-10 pt-28 text-white">
            <h2 className="font-serif text-[29px] leading-[1.15] text-[var(--accent)]">Personalised<br />Management</h2>
            <ul className="mt-5 space-y-2 font-serif text-[17px] leading-[1.4]"><li className="flex gap-2"><span aria-hidden="true" className="mt-1 shrink-0 text-sm leading-none text-[var(--primary)]">★</span>Individualised care recommendations.</li><li className="flex gap-2"><span aria-hidden="true" className="mt-1 shrink-0 text-sm leading-none text-[var(--primary)]">★</span>Movement and activity guidance.</li><li className="flex gap-2"><span aria-hidden="true" className="mt-1 shrink-0 text-sm leading-none text-[var(--primary)]">★</span>Appropriate clinical referrals.</li></ul>
          </div>
        </article>

        <article className="absolute left-[21.9%] top-[435px] h-[366px] w-[57.9%] overflow-hidden bg-[var(--secondary)] text-white">
          <img src="/images/pain-management/rehabilitation.jpg" alt="Rehabilitation support" className="h-full w-full object-cover opacity-55" />
          <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
            <div className="flex items-center gap-0 text-[var(--accent)]"><span className="text-[42px]">◉</span><span className="text-[17px] uppercase tracking-wide">Rehabilitation Support</span></div>
            <ul className="mt-7 flex w-full max-w-[900px] items-start justify-center gap-7 font-serif text-[16px] leading-[1.4]"><li className="flex flex-1 justify-center gap-2"><span aria-hidden="true" className="mt-1 shrink-0 text-sm leading-none text-[var(--primary)]">★</span>Functional movement guidance.</li><li className="flex flex-1 justify-center gap-2"><span aria-hidden="true" className="mt-1 shrink-0 text-sm leading-none text-[var(--primary)]">★</span>Mobility-focused rehabilitation.</li><li className="flex flex-1 justify-center gap-2"><span aria-hidden="true" className="mt-1 shrink-0 text-sm leading-none text-[var(--primary)]">★</span>Follow-up assessments, where available.</li></ul>
            <a href="#appointment" className="pain-button mt-7 w-fit px-5 py-4 text-sm font-bold"><span className="sm:hidden">Book Your Consultation</span><span className="hidden sm:inline">Book Your Knee Consultation ↗</span></a>
          </div>
        </article>

        <article className="hidden absolute left-[45.6%] top-[435px] h-[366px] w-[34.2%] overflow-hidden bg-[#171313]">
          <img src="/images/pain-management/rehabilitation.jpg" alt="Knee rehabilitation support" className="h-full w-full object-cover" />
          <div className="absolute inset-0 flex items-center justify-center bg-[#171313]/15">
            <a href="#appointment" aria-label="Book your consultation" className="flex h-[112px] w-[112px] items-center justify-center rounded-full bg-white/60 text-[34px] text-[#171313] shadow-[0_0_0_28px_rgba(255,255,255,0.18)]">▶</a>
          </div>
        </article>

        <article className="absolute right-[1.5%] top-[170px] h-[490px] w-[19%] overflow-hidden bg-[#171313] text-white">
          <img src="/images/pain-management/Personalised.jpg" alt="Knee care consultation" className="h-full w-full object-cover opacity-45" />
          <div className="absolute inset-0 bg-[#171313]/65 px-7 py-16">
            <ul className="space-y-4 font-serif text-[22px] leading-[1.35]"><li className="flex gap-3"><span aria-hidden="true" className="mt-1 shrink-0 text-sm leading-none text-[var(--primary)]">★</span>Struggling With Knee Discomfort?</li><li className="flex gap-3"><span aria-hidden="true" className="mt-1 shrink-0 text-sm leading-none text-[var(--primary)]">★</span>Explore Personalised Knee Pain Management.</li><li className="flex gap-3"><span aria-hidden="true" className="mt-1 shrink-0 text-sm leading-none text-[var(--primary)]">★</span>Take a Step Towards Better Knee Mobility.</li></ul>
            <div className="absolute bottom-16 left-7 flex items-end gap-4"><span className="text-[72px] leading-none text-white/25">❞</span><p><span className="block font-serif text-[20px] text-[var(--accent)]">Get Your Knee Pain Assessed</span><span className="block text-sm tracking-[.08em] text-white/80">KNEE MANAGEMENT</span></p></div>
          </div>
        </article>
      </div>

      <div className="relative mx-auto grid max-w-xl gap-4 px-4 sm:gap-5 sm:px-5 lg:hidden">
        <MosaicCard image="/images/pain-management/Knee-Assessment.jpg" title="Knee Assessment" text="Evaluate knee discomfort, movement, mobility and relevant treatment history." />
        <div className="rounded-[8px] bg-[var(--accent)] px-6 py-8 text-[var(--secondary)] sm:px-8 sm:py-10"><h2 className="font-serif text-2xl sm:text-3xl">Knee Care Support</h2><p className="mt-2 font-serif text-base leading-relaxed sm:mt-3 sm:text-lg">Supporting more comfortable movement and everyday mobility.</p></div>
        <MosaicCard image="/images/pain-management/Personalised.jpg" title="Personalised Management" text="Individualised recommendations, movement guidance and appropriate referrals." />
        <MosaicCard image="/images/pain-management/rehabilitation.jpg" title="Book Your Knee Consultation" text="Get an individual assessment and explore suitable knee care options." />
        <a href="#appointment" className="pain-button mb-3 px-6 py-4 text-center text-base font-medium sm:mb-0 sm:px-7 sm:py-4 sm:text-lg"><span className="sm:hidden">Book Your Consultation</span><span className="hidden sm:inline">Book Appointment</span></a>
      </div>
    </section>
  );
}

function MosaicCard({ image, title, text }: { image: string; title: string; text: string }) {
  return <article className="relative min-h-[240px] overflow-hidden rounded-[8px] bg-[#171313] sm:min-h-[310px]"><img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#171313] via-[#171313]/45 to-transparent p-5 text-white sm:p-7"><h2 className="font-serif text-2xl text-[var(--accent)] sm:text-3xl">{title}</h2><p className="mt-2 font-serif text-base leading-relaxed sm:mt-3 sm:text-lg">{text}</p></div></article>;
}
