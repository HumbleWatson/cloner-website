import Image from "next/image";
import Link from "next/link";

export default function StoreSection() {
  return (
    <section data-theme="lime" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs uppercase tracking-[0.3em] text-black/50 mb-4">Lando Store</p>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-black mb-6">
              World Drivers&apos;
              <br />
              <span className="text-black/80">Champion</span>
            </h2>
            <p className="text-lg text-black/60 mb-8 max-w-md">
              Celebrate this incredible moment with a collection designed for the fans who never
              stopped believing. Wear it, frame it, treasure it forever.
            </p>
            <Link
              href="https://landonorris.store/"
              target="_blank"
              className="inline-flex items-center gap-2 bg-black text-[#d2ff00] rounded-full px-8 py-3 font-bold uppercase tracking-wider text-sm hover:bg-black/80 transition-colors"
            >
              Visit the store
              <span className="text-lg">→</span>
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/69458be88faa89137717632c_lando-store-gold-2.webp",
              "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/69458be7e803d4123abb47dd_lando-store-gold-5.webp",
              "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/69458be8f7e939c143a9bed6_lando-store-gold-3.webp",
              "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/69458be7e4ccfdba84b69d27_lando-store-gold-1.webp",
            ].map((src, i) => (
              <div key={i} className="relative aspect-square rounded-xl overflow-hidden">
                <Image
                  src={src}
                  alt="Store product"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
