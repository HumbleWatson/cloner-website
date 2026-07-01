import Link from "next/link";

export default function TrackSection() {
  return (
    <section data-theme="dark" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12">
        <Link
          href="/on-track"
          className="group relative aspect-[4/5] bg-gradient-to-br from-[#1a1a1a] to-[#101400] rounded-3xl overflow-hidden p-8 md:p-12 flex flex-col justify-end"
        >
          <h3 className="text-6xl md:text-8xl font-bold text-white leading-[0.85]">
            ON
            <br />
            TRACK
          </h3>
          <p className="text-white/50 text-sm md:text-base mt-4 max-w-xs">
            Most recent <strong className="text-white">results</strong>, career stats and photos from
            trackside.
          </p>
          <span className="mt-6 inline-flex items-center gap-2 text-[#d2ff00] text-sm uppercase tracking-wider font-medium group-hover:gap-4 transition-all">
            Explore
            <span className="text-lg">→</span>
          </span>
        </Link>

        <Link
          href="/off-track"
          className="group relative aspect-[4/5] bg-gradient-to-br from-[#1a1a1a] to-[#101400] rounded-3xl overflow-hidden p-8 md:p-12 flex flex-col justify-end"
        >
          <h3 className="text-6xl md:text-8xl font-bold text-white leading-[0.85]">
            OFF
            <br />
            TRACK
          </h3>
          <p className="text-white/50 text-sm md:text-base mt-4 max-w-xs">
            <strong className="text-white">Campaigns</strong>, shoots and other such promotional
            materials for fans
          </p>
          <span className="mt-6 inline-flex items-center gap-2 text-[#d2ff00] text-sm uppercase tracking-wider font-medium group-hover:gap-4 transition-all">
            Explore
            <span className="text-lg">→</span>
          </span>
        </Link>
      </div>
    </section>
  );
}
