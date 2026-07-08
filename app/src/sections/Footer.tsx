export default function Footer() {
  return (
    <footer className="relative w-full bg-[#f5f5f5] py-24 md:py-32">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
        {/* Massive Brand Name */}
        <h2
          className="text-6xl md:text-8xl lg:text-9xl font-medium text-black tracking-tight mb-16"
          style={{ letterSpacing: '-0.04em' }}
        >
          FlowDump
        </h2>

        {/* Slogan */}
        <p className="text-sm text-[#888888] mb-12 tracking-wide">
          Protect your flow. Dump your mind.
        </p>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-[#888888]">
          <span>&copy; 2026 FlowDump Inc.</span>
          <a href="#" className="hover:text-black transition-colors duration-300">
            Twitter
          </a>
          <a href="#" className="hover:text-black transition-colors duration-300">
            Instagram
          </a>
          <a href="#" className="hover:text-black transition-colors duration-300">
            Privacy
          </a>
          <a href="#" className="hover:text-black transition-colors duration-300">
            Terms
          </a>
        </div>
      </div>
    </footer>
  )
}
