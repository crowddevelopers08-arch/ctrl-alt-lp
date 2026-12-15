import TkFooter from "@/components/pain-management/tk-footer";
import TkNav from "@/components/pain-management/tk-nav";

const effectiveYear = 2026;

const sections = [
  {
    title: "1. Introduction",
    content:
      "Sparsh Integrative Medical Centre (“Sparsh”, “we”, “us” or “our”) is committed to protecting the privacy and personal data of visitors to our website and participants in our weight management programmes. This Privacy Policy explains how we collect, use, store and protect your information.",
  },
  {
    title: "2. Information We Collect",
    items: [
      "Full name and contact details (mobile number)",
      "Health-related information you share through our consultation form",
      "Preferred contact time and communication preferences",
      "Website usage data through cookies and analytics",
    ],
  },
  {
    title: "3. How We Use Your Information",
    items: [
      "To respond to your consultation enquiries",
      "To schedule and manage appointments",
      "To provide personalised weight management recommendations",
      "To communicate programme updates and follow-up information",
      "To improve our website and services",
    ],
  },
  {
    title: "4. Data Protection",
    content:
      "We implement appropriate technical and organisational measures to protect your personal data against unauthorised access, alteration, disclosure or destruction. Your health-related information is handled with strict confidentiality in accordance with applicable medical data protection standards.",
  },
  {
    title: "5. Data Sharing",
    content:
      "We do not sell, trade or transfer your personal information to third parties. Your data may be shared only with healthcare professionals within Sparsh Integrative Medical Centre who are directly involved in your care and consultation.",
  },
  {
    title: "6. Your Rights",
    items: [
      "Request access to the personal data we hold about you",
      "Request correction of inaccurate or incomplete data",
      "Request deletion of your personal data",
      "Withdraw consent for data processing at any time",
    ],
  },
  {
    title: "7. Cookies",
    content:
      "Our website may use cookies to enhance your browsing experience and analyse website traffic. You can control cookie settings through your browser preferences.",
  },
  {
    title: "8. Contact Us",
    content:
      "If you have questions about this Privacy Policy or wish to exercise your data rights, please contact us at:",
    contact: true,
  },
  {
    title: "9. Updates to This Policy",
    content:
      "We may update this Privacy Policy from time to time. Any changes will be reflected on this page with the updated effective date.",
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <TkNav />
      <section className="relative min-h-[70vh] overflow-hidden bg-[var(--light-bg)] pb-[60px] pt-[140px] sm:pb-[100px] sm:pt-[160px]">
        <div className="pointer-events-none absolute right-[-120px] top-24 h-80 w-80 rounded-full bg-[var(--primary)]/10" />
        <div className="pointer-events-none absolute bottom-0 left-[-100px] h-72 w-72 rounded-full bg-[var(--accent)]/20" />
        <div className="container relative">
          <div className="max-w-[800px] mx-auto">
            {/* Page Header */}
            <div className="mb-10 sm:mb-14">
              <span className="mb-3 inline-flex rounded-full bg-[var(--primary)]/10 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-[var(--primary)]">Legal</span>
              <h1 className="text-3xl font-bold leading-[1.2] text-[var(--heading-color)] sm:text-4xl lg:text-[42px]">
                Privacy Policy
              </h1>
              <p className="mt-3 text-sm text-[var(--body-color)]">
                Effective Date: {effectiveYear}
              </p>
            </div>

            {/* Sections */}
            <div className="space-y-8 sm:space-y-10">
              {sections.map((section) => (
                <div key={section.title} className="rounded-[10px] border border-[var(--primary)]/10 bg-white p-5 shadow-[0_12px_30px_rgba(255,81,82,0.06)] sm:p-7">
                  <h2 className="mb-3 text-xl font-bold text-[var(--heading-color)] sm:text-2xl">
                    {section.title}
                  </h2>

                  {section.content && (
                    <p className="text-sm leading-[1.8] text-[var(--body-color)] sm:text-base">
                      {section.content}
                    </p>
                  )}

                  {section.items && (
                    <ul className="mt-2 space-y-2">
                      {section.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-[1.7] text-[var(--body-color)] sm:text-base"
                        >
                          <span
                            className="mt-1.5 shrink-0 text-sm leading-none text-[var(--primary)]"
                          >★</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.contact && (
                    <div className="mt-4 rounded-[8px] bg-[var(--light-bg)] p-5 sm:p-6">
                      <p className="mb-1 text-sm leading-[1.8] text-[var(--body-color)] sm:text-base">
                        <strong>Phone:</strong>{" "}
                        <a
                          href="tel:+919247599953"
                          className="text-[var(--primary)] hover:underline"
                        >
                          +91 9247599953
                        </a>
                      </p>
                      <p className="mb-0 text-sm leading-[1.8] text-[var(--body-color)] sm:text-base">
                        <strong>Location:</strong> Chilkur Balaji Temple Road, Hyderabad.
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <TkFooter />
    </>
  );
}
