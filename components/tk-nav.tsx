export default function TkNav() {
  return (
    <header className="absolute top-0 left-0 w-full z-50 border-b border-black/10">
      <div className="w-full max-w-[1600px] mx-auto px-5 sm:px-10 xl:px-25">
        <div className="flex items-center justify-between h-24 sm:h-[106px]">
          {/* Logo */}
          <a href="/" className="flex items-center h-full shrink-0" aria-label="Ctrl Alt Health home">
            <img
              src="/logo-ctrl.jpeg"
              alt="Ctrl Alt Health"
              className="h-[76px] w-[76px] rounded-[22px] bg-white object-contain p-1 shadow-sm ring-1 ring-black/10 sm:h-[92px] sm:w-[92px]"
            />
          </a>

          {/* Back to Home */}
          <a href="/" className="btn-gradient">
            Back to Home
          </a>
        </div>
      </div>
    </header>
  );
}
