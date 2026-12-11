const copyrightYear = 2026;

export default function TkFooter() {
  return (
    <div className="py-[30px] bg-white text-base border-t border-black/5">
      <div className="container">
        <div className="row items-center">
          <div className="lg:w-1/2 w-full lg:text-left text-center">
            <p className="text-sm font-medium mb-0">
              © {copyrightYear}{" "}
              <a href="/" className="text-[var(--primary)]">
                Ctrl Alt Heal | Sparsh
              </a>
              . All Rights Reserved.
            </p>
          </div>
          <div className="lg:w-1/2 w-full lg:text-right text-center">
            <div className="flex items-center justify-center md:justify-center xl:justify-end mt-4 lg:mt-0">
              <p className="text-sm font-medium mb-0">
                <a href="/privacy-policy" className="hover:text-[var(--primary)]">
                  Terms and Conditions
                </a>{" "}
                |{" "}
                <a href="/privacy-policy" className="hover:text-[var(--primary)]">
                  Privacy Policy
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
