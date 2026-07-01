import Image from "next/image";
import Link from "next/link";

const socialImages = [
  "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68d3ba846e593e52541fb7a8_Lando-6-on-track.webp",
  "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/6830302d42237886d0c4b24c_ln-social-img-2.webp",
  "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68d3ba8463e72a95c2d8a0ba_Lando-4-off-track.webp",
  "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68d3ba848fb98d1ca68eb6c8_Lando-5-off-track.webp",
  "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68d3ba8449f0506fbaad037b_Lano-5-on-track.webp",
  "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/6830302dadd0727e6ac034dd_ln-social-img-6.webp",
  "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68d3ba83f162f4d2f4e78442_Lando-6-off-track.webp",
];

export default function SocialSection() {
  return (
    <section data-theme="light" className="py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="text-xs uppercase tracking-[0.3em] text-black/40 mb-4 text-center">
          what&apos;s up On Socials
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-12">
          {socialImages.map((src, i) => (
            <div
              key={i}
              className={`relative aspect-square rounded-xl overflow-hidden ${i === 0 ? "row-span-2 col-span-2" : ""}`}
            >
              <Image
                src={src}
                alt={`Social image ${i + 1}`}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
            </div>
          ))}
        </div>

        <p className="text-center text-lg text-black/50 mb-6">Follow Lando on social media</p>

        <div className="flex justify-center gap-8">
          {[
            { label: "TikTok", href: "https://www.tiktok.com/@landonorris" },
            { label: "Instagram", href: "https://www.instagram.com/lando" },
            { label: "Youtube", href: "https://www.youtube.com/@LandoNorris" },
            { label: "Twitch", href: "https://www.twitch.tv/landonorris" },
          ].map((s) => (
            <Link
              key={s.label}
              href={s.href}
              target="_blank"
              className="text-sm uppercase tracking-wider text-black/40 hover:text-[#d2ff00] transition-colors"
            >
              {s.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
