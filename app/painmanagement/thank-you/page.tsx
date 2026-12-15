import TkFooter from "@/components/pain-management/tk-footer";
import TkNav from "@/components/pain-management/tk-nav";

export default function ThankYou() {
  return (
    <>
      <TkNav />
      <section className="relative flex min-h-[50vh] items-center overflow-hidden bg-[var(--light-bg)] pb-[80px] pt-[140px] sm:pb-[55px] sm:pt-[135px]">
        <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-[var(--primary)]/10" />
        <div className="pointer-events-none absolute -right-28 bottom-0 h-80 w-80 rounded-full bg-[var(--accent)]/20" />
        <div className="container relative text-center">
          {/* Success Icon */}
          <div
            className="mx-auto mb-8 flex h-[90px] w-[90px] items-center justify-center rounded-full bg-[var(--primary)] shadow-[0_16px_35px_rgba(255,81,82,0.28)] sm:h-[110px] sm:w-[110px]"
          >
            <svg
              className="w-10 h-10 sm:w-12 sm:h-12 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </div>

          {/* Heading */}
          <h1 className="mb-4 text-3xl font-bold leading-[1.2] text-[var(--heading-color)] sm:text-4xl lg:text-5xl">
            Thank You for Reaching Out.
          </h1>

          {/* Message */}
          <p className="mx-auto mb-4 max-w-[600px] text-base leading-[1.7] text-[var(--body-color)] sm:text-lg">
            We have received your enquiry. Our wellness team will review your details and contact you during your preferred time.
          </p>
          <p className="mx-auto mb-8 max-w-[540px] text-sm leading-[1.7] text-[var(--body-color)] sm:text-base">
            If you need to speak with us sooner, call us at{" "}
            <a
              href="tel:+919247599953"
              className="text-[var(--primary)] font-semibold hover:underline"
            >
              +91 9247599953
            </a>
          </p>
          <a href="/painmanagement" className="pain-button inline-flex items-center justify-center px-7 py-3.5 text-sm font-bold sm:px-8 sm:py-4 sm:text-base">Back to Pain Management</a>
        </div>
      </section>
      <TkFooter />
    </>
  );
}
