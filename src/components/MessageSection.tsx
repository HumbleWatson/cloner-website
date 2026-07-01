import Image from "next/image";

export default function MessageSection() {
  return (
    <section data-theme="dark" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-white/40 mb-6">
            mclaren f1 since 2019
          </p>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-white mb-8">
            Message from
            <br />
            <span className="text-[#d2ff00]">Lando</span>
          </h2>
          <p className="text-lg md:text-xl text-white/70 leading-relaxed max-w-lg">
            <strong className="text-white">Redefining</strong> limits, fighting for{" "}
            <strong className="text-white">wins</strong>, bringing it all in all ways. Defining a{" "}
            <strong className="text-white">legacy</strong> in Formula 1 on and off the track.
          </p>
        </div>
        <div className="relative aspect-[3/4] w-full max-w-md mx-auto">
          <Image
            src="https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68302baa04b14a1ca33c0b25_ln-home-horiz-1.webp"
            alt="Lando Norris"
            fill
            className="object-cover rounded-2xl"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
