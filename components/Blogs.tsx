const IMG_BASE = "https://clinicmaster.dexignzone.com/tailwind/demo/fatloss";

const blogSide = [
  {
    image: `${IMG_BASE}/images/blog/grid/pic1.webp`,
    title: 'Expert Insights on Medical Weight',
    desc: "It is a long established fact that a reader will be distracted by the.",
  },
  {
    image: `${IMG_BASE}/images/blog/grid/pic2.webp`,
    title: "Doctor-Approved Weight Guide",
    desc: "It is a long established fact that a reader will be distracted by the.",
  },
];

export default function Blogs() {
  return (
    <section className="py-[30px] sm:py-10 md:py-[50px] xl:py-[70px] 2xl:py-[100px]">
      <div className="container">
        {/* Section Head */}
        <div className="mb-5 sm:mb-[30px] text-center">
          <span className="subtitle-badge">Our Blogs</span>
          <h2 className="text-2xl sm:text-[32px] lg:text-[38px] 2xl:text-5xl font-bold capitalize leading-[1.3]">
            Stay Informed with Our <br className="hidden sm:block" /> Latest
            Health Blogs
          </h2>
        </div>

        {/* Blog Grid: 1/4 - 1/2 - 1/4 */}
        <div className="row g-20">
          {/* Left Small Card */}
          <div className="lg:w-1/4 w-full">
            <div className="relative z-[1] h-full">
              <div className="rounded-2xl h-[250px] sm:h-[320px] mb-[15px] overflow-hidden relative">
                <img
                  src={blogSide[0].image}
                  alt={blogSide[0].title}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute top-5 left-5 text-white rounded-xl font-medium text-xs py-1 pr-4 pl-5 leading-[1.4] inline-flex items-center gap-1"
                  style={{
                    background:
                      "var(--gradient-primary)",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white absolute left-2.5" />
                  12 Jan 2026
                </div>
              </div>
              <h3 className="text-xl xl:text-2xl font-semibold">
                <a href="#" className="hover:text-[var(--primary)]">
                  {blogSide[0].title}
                </a>
              </h3>
              <p className="text-sm mt-1">{blogSide[0].desc}</p>
              <a
                href="#"
                className="font-medium text-[var(--primary)] mt-2 inline-block"
              >
                Read More
              </a>
            </div>
          </div>

          {/* Center Large Card */}
          <div className="lg:w-1/2 w-full">
            <div
              className="relative overflow-hidden rounded-3xl h-[400px] lg:h-[515px] bg-cover"
              style={{
                backgroundImage: `url(${IMG_BASE}/images/blog/grid/pic3.webp)`,
              }}
            >
              {/* Gradient overlay */}
              <div
                className="absolute h-full left-0 w-full top-0 opacity-80"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(255, 178, 102, 0.3) 0%, var(--primary) 100%)",
                }}
              />
              <div className="p-5 xl:p-8 xl:pt-[70px] pt-[60px] w-full h-full flex flex-col z-[1] relative">
                <div
                  className="absolute top-8 left-8 text-white rounded-xl font-medium text-xs py-1 pr-4 pl-5 leading-[1.4] inline-flex items-center gap-1"
                  style={{
                    background:
                      "var(--gradient-primary)",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white absolute left-2.5" />
                  12 Jan 2026
                </div>
                <div className="flex gap-2.5 flex-1 justify-end flex-col">
                  <h3 className="text-xl xl:text-2xl mb-0 leading-[1.6]">
                    <a href="#" className="text-white hover:opacity-90">
                      The Art of Managing Business and Patient Care
                    </a>
                  </h3>
                  <p className="text-lg text-white font-normal">
                    It is a long established fact that a reader will be
                    distracted by the readable content.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Small Card */}
          <div className="lg:w-1/4 w-full">
            <div className="relative z-[1] h-full">
              <div className="rounded-2xl h-[250px] sm:h-[320px] mb-[15px] overflow-hidden relative">
                <img
                  src={blogSide[1].image}
                  alt={blogSide[1].title}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute top-5 left-5 text-white rounded-xl font-medium text-xs py-1 pr-4 pl-5 leading-[1.4] inline-flex items-center gap-1"
                  style={{
                    background:
                      "var(--gradient-primary)",
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-white absolute left-2.5" />
                  12 Jan 2026
                </div>
              </div>
              <h3 className="text-xl xl:text-2xl font-semibold">
                <a href="#" className="hover:text-[var(--primary)]">
                  {blogSide[1].title}
                </a>
              </h3>
              <p className="text-sm mt-1">{blogSide[1].desc}</p>
              <a
                href="#"
                className="font-medium text-[var(--primary)] mt-2 inline-block"
              >
                Read More
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
