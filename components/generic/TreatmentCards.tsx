type Treatment = {
  title: string;
  description: string;
  image: string;
  imagePosition: string;
  icon: string;
};

const treatments: Treatment[] = [
  {
    title: "Residential Ayurvedic\nWellness",
    description: "Stay at our wellness facility and experience a dedicated environment focused on your wellbeing.",
    image: "/images/generic/ayurvedic-treatment.jpg",
    imagePosition: "object-[43%_center]",
    icon: "/images/generic/tre-icon-1.png",
  },
  {
    title: "Personalised\nAyurvedic Care",
    description: "Explore suitable traditional Ayurvedic wellness practices based on your individual requirements.",
    image: "/images/generic/Ayurveda-and-Personalized-Medicine.webp",
    imagePosition: "object-[56%_center]",
    icon: "/images/generic/tre-icon-2.png",
  },
  {
    title: "Gentle and Comfortable\nExperiences",
    description: "Experience wellness practices with attention to your comfort and individual needs.",
    image: "/images/generic/Gentle-and-Comfortable.png",
    imagePosition: "object-[20%_center]",
    icon: "/images/generic/tre-icon-3.png",
  },
  {
    title: "Peaceful Stay\nand Relaxation",
    description: "Take a break from your daily routine and focus on your wellness in a relaxing environment.",
    image: "/images/generic/Yoga-practitioner.jpg",
    imagePosition: "object-[68%_center]",
    icon: "/images/generic/tre-icon-4.png",
  },
];

function TreatmentCard({ treatment }: { treatment: Treatment }) {
  return (
    <article className="grid overflow-hidden rounded-2xl border border-[#d9d9d9] bg-[#F9F7F2] sm:rounded-tl-[25px] sm:rounded-tr-[25px] sm:rounded-br-[120px] md:min-h-[400px] md:grid-cols-[46%_54%]">
      <div className="h-[180px] overflow-hidden rounded-t-2xl sm:h-[280px] sm:rounded-tl-[24px] sm:rounded-tr-[120px] sm:rounded-br-[24px] md:h-auto md:rounded-t-none">
        <img src={treatment.image} alt={treatment.title.replace("\n", " ")} className={`h-full w-full object-cover ${treatment.imagePosition}`} />
      </div>
      <div className="flex flex-col items-start px-5 py-5 sm:px-[48px] sm:py-[44px]">
        <img src={treatment.icon} alt="" className="h-[40px] w-[40px] sm:h-[66px] sm:w-[66px]" style={{ filter: "brightness(0) saturate(100%) invert(45%) sepia(90%) saturate(600%) hue-rotate(345deg) brightness(95%) contrast(90%)" }} />
        <h2 className="mt-3 whitespace-pre-line font-serif text-[20px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--secondary)] sm:mt-[24px] sm:text-[28px] md:text-[32px]">{treatment.title}</h2>
        <p className="mt-2 text-[12px] leading-[1.7] tracking-[-0.02em] text-[var(--body-color)] sm:mt-[14px] sm:max-w-[290px] sm:text-[14px]">{treatment.description}</p>
        <a href="#contact" className="mt-3 text-[13px] font-bold tracking-[-.045em] text-[var(--primary)] transition hover:text-[var(--primary-dark)] sm:mt-auto sm:pt-5 sm:text-[15px]">Discover More</a>
      </div>
    </article>
  );
}

export default function TreatmentCards() {
  return (
    <section id="treatment" className="px-4 py-10 sm:px-8 sm:py-16 lg:px-12 lg:py-[64px]">
      <div className="mx-auto max-w-[1632px]">
        <div className="mx-auto mb-9 max-w-[680px] text-center sm:mb-11">
          <h2 className="font-serif text-[24px] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--secondary)] sm:text-[32px] lg:text-[38px] xl:text-[44px]">
            Experience Ayurveda Beyond a Regular Consultation
          </h2>
          <p className="mt-2 text-[12px] leading-[1.8] tracking-[-0.02em] text-[var(--body-color)] sm:mt-3 sm:text-[14px]">
            At Sparsh, your wellness journey can extend beyond a regular visit. Explore residential wellness programmes where you can stay and experience personalised Ayurvedic care in a calm and comfortable environment.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-[36px] gap-y-7 lg:grid-cols-2 lg:gap-y-[28px]">
          {treatments.map((treatment) => <TreatmentCard key={treatment.title} treatment={treatment} />)}
        </div>
      </div>
    </section>
  );
}