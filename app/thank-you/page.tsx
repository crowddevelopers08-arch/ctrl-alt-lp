import TkNav from "@/components/tk-nav";
import TkFooter from "@/components/tk-footer";

export default function ThankYou() {
  return (
    <>
      <TkNav />
      <section className="pt-[140px] sm:pt-[160px] pb-[80px] sm:pb-[75px] bg-white min-h-[50vh] flex items-center">
        <div className="container text-center">
          {/* Success Icon */}
          <div
            className="w-[90px] h-[90px] sm:w-[110px] sm:h-[110px] rounded-full flex items-center justify-center mx-auto mb-8"
            style={{ background: "var(--gradient-primary)" }}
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
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.2] mb-4 text-[var(--heading)]">
            Thank You for Reaching Out.
          </h1>

          {/* Message */}
          <p className="text-base sm:text-lg text-[var(--body)] leading-[1.7] max-w-[600px] mx-auto mb-4">
            We have received your enquiry. Our wellness team will review your details and contact you during your preferred time.
          </p>
          <p className="text-sm sm:text-base text-[var(--body)] leading-[1.7] max-w-[540px] mx-auto mb-10">
            If you need to speak with us sooner, call us at{" "}
            <a
              href="tel:+919247599953"
              className="text-[var(--primary)] font-semibold hover:underline"
            >
              +91 9247599953
            </a>
          </p>
        </div>
      </section>
      <TkFooter />
    </>
  );
}
