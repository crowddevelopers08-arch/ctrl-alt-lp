export default function TkNav() {
  return (
    <header className="absolute left-0 top-0 z-50 w-full border-b border-[var(--primary)]/10 bg-white/90 backdrop-blur-sm">
      <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-10 xl:px-25">
        <div className="flex items-center justify-between h-24 sm:h-[106px]">
          {/* Logo */}
          <a href="/painmanagement" className="flex items-center h-full shrink-0" aria-label="Ctrl Alt Health home">
            <img
              src="/logo-ctrl.jpeg"
              alt="Ctrl Alt Health"
              className="h-[76px] w-[76px] rounded-[22px] bg-white object-contain p-1 shadow-sm ring-1 ring-black/10 sm:h-[92px] sm:w-[92px]"
            />
          </a>

          {/* Back to Home */}
          <a href="/painmanagement" className="pain-button inline-flex items-center justify-center px-5 py-3 text-sm font-bold sm:px-6 sm:py-3.5">
            Back to Home
          </a>
        </div>
      </div>
    </header>
  );
}
