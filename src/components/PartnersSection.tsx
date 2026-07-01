import Image from "next/image";
import Link from "next/link";

const partners = [
  { name: "Ralph Lauren", logo: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/67d4349e00e6b7904f3746a3_ln4-ln4-collab-logo-ralph.svg" },
  { name: "Mind", logo: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/67d435767c599270fb721513_ln4-ln4-collab-logo-mind.svg" },
  { name: "PS4", logo: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/67efc88cf1d78e3e7624d5e3_ln4-ln4-collab-logo-ps4.svg" },
  { name: "Quadrant", logo: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/67efc88cb3373daa7ba240d6_ln4-ln4-collab-logo-tumi.svg" },
  { name: "Tumi", logo: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/67efc88c1939bc87931c2599_ln4-ln4-collab-logo-hilton.svg" },
  { name: "Hilton", logo: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68d294a99b218abd71dc0764_ln4-ln4-collab-logo-uber.svg" },
  { name: "Uber", logo: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68dbd5d7e14222573f46ebdb_ln4-ln4-collab-lnkart.svg" },
  { name: "Bell", logo: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68dbd5d72c50967c2195c702_ln4-ln4-collab-bell-helmets.svg" },
  { name: "Pure Electric", logo: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68dbd5d718fcdbf76afbcc45_ln4-ln4-collab-pure-electric.svg" },
  { name: "Google", logo: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68dbd5d7a8a302c07e91904d_ln4-ln4-collab-google.svg" },
];

export default function PartnersSection() {
  return (
    <section data-theme="dark" className="py-24 md:py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-white mb-4 text-center">
          partners
          <br />
          <span className="text-[#d2ff00]">&amp; campaigns</span>
        </h2>
        <p className="text-white/50 text-center max-w-xl mx-auto mb-16">
          Lando is proud to collaborate with a range of partners, who share his passion for
          performance across a range of industries.
        </p>

        <div className="flex flex-wrap justify-center gap-8 md:gap-12 mb-12">
          {partners.slice(0, 5).map((p) => (
            <div key={p.name} className="h-12 md:h-16 w-24 md:w-32 relative grayscale hover:grayscale-0 transition-all duration-500">
              <Image src={p.logo} alt={p.name} fill className="object-contain" sizes="8rem" />
            </div>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          {partners.slice(5).map((p) => (
            <div key={p.name} className="h-12 md:h-16 w-24 md:w-32 relative grayscale hover:grayscale-0 transition-all duration-500">
              <Image src={p.logo} alt={p.name} fill className="object-contain" sizes="8rem" />
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/partnerships"
            className="inline-flex items-center gap-2 text-white/50 hover:text-[#d2ff00] text-sm uppercase tracking-wider transition-colors"
          >
            View partnerships
            <span className="text-lg">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
