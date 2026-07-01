import Link from "next/link";

export default function HeroSection() {
  return (
    <section
      data-theme="dark"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6"
    >
      <div className="text-center z-10">
        <p className="text-sm md:text-base uppercase tracking-[0.2em] mb-4 text-white/70">
          2025 McLaren Formula 1 Driver
        </p>
        <h1 className="text-7xl md:text-9xl lg:text-[10rem] font-bold leading-[0.9] tracking-tighter text-white">
          Lando
          <br />
          Norris
        </h1>
      </div>

      <div className="absolute bottom-12 left-0 right-0 flex flex-col items-center gap-4 z-10">
        <div className="flex items-center gap-3">
          <span className="text-xs uppercase tracking-[0.15em] text-white/60">Next Race</span>
          <Link
            href="/calendar"
            className="inline-flex items-center gap-2 rounded-full bg-[#d2ff00] px-5 py-2 text-sm font-bold text-[#101400] uppercase tracking-wider hover:bg-[#befc2b] transition-colors"
          >
            Spielberg gp
          </Link>
        </div>

        <p className="text-xs uppercase tracking-[0.3em] text-white/40 mt-4">
          mclaren f1 since 2019
        </p>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#101400] to-transparent pointer-events-none" />
    </section>
  );
}
