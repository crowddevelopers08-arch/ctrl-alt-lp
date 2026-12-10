const IMG_BASE = "https://clinicmaster.dexignzone.com/tailwind/demo/fatloss";

export default function PlayVideo() {
  return (
    <section className="relative overflow-hidden z-[1]">
      <div
        className="flex items-center justify-center relative z-[1] bg-cover bg-top h-[350px] sm:h-[500px] md:h-[450px] lg:h-[850px]"
        style={{
          backgroundImage: `url(${IMG_BASE}/images/background/bg1.png)`,
        }}
      >
        {/* Dark overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-[var(--secondary)]/30" />

        <div className="container relative z-[1]">
          <div className="flex justify-center">
            <button className="w-20 h-20 md:w-[145px] md:h-[145px] flex items-center justify-center rounded-full bg-white text-[var(--primary)] text-2xl md:text-5xl shadow-xl hover:scale-110 transition-transform duration-300">
              <i className="fa fa-play" />
            </button>
          </div>
        </div>

        {/* PLAY VIDEO text */}
        <span className="absolute text-5xl sm:text-8xl md:text-[100px] lg:text-[150px] xl:text-[200px] font-extrabold text-white left-1/2 -translate-x-1/2 bottom-[-5%] sm:bottom-[-4%] md:bottom-[-5%] lg:bottom-[-7%] xl:bottom-[-9%] w-max leading-[1.2] z-[1]">
          PLAY VIDEO
        </span>
      </div>
    </section>
  );
}
