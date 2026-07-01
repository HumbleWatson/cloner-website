import Image from "next/image";
import Link from "next/link";

const pageLinks = [
  { label: "Home", href: "/" },
  { label: "On Track", href: "/on-track" },
  { label: "Off Track", href: "/off-track" },
  { label: "Partnerships", href: "/partnerships" },
  { label: "Calendar", href: "/calendar" },
  { label: "Store", href: "https://store.landonorris.com/", external: true },
];

const socialLinks = [
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@landonorris",
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/lando",
  },
  {
    label: "YouTube",
    href: "https://www.youtube.com/@LandoNorris",
  },
  {
    label: "Twitch",
    href: "https://www.twitch.tv/landonorris",
  },
];

const partnerLogos = [
  "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/67d33eb40292f3a5fef32ed3_ln4-footer-logo-add-c.svg",
  "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68dbd5d7361eb2ca03ba0929_ln4-footer-logo-google.svg",
  "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68dbd5d722f5ba2f4074cbe7_ln4-footer-logo-ralph-lauren.svg",
  "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68dbd5d70a9e147b77952c0d_ln4-footer-logo-android.svg",
  "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68dbd5d7564fc5a9fccf822f_ln4-footer-logo-pap.svg",
  "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68dbd5d761eeca9060e00622_ln4-footer-logo-monster.svg",
  "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68dbd5d74d2804b912ed1fcc_ln4-footer-logo-hilton.svg",
];

export default function FooterSection() {
  return (
    <footer className="bg-[#101400] text-white px-6 py-16 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <a
            href="mailto:business@landonorris.com"
            className="text-2xl md:text-3xl font-medium tracking-tight hover:text-[#d2ff00] transition-colors duration-300 inline-block"
          >
            business@landonorris.com
          </a>
        </div>

        <div className="mb-16">
          <p className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-none">
            Always bringing the fight.
          </p>
        </div>

        <div className="mb-16 overflow-hidden">
          <div className="flex items-center gap-12 overflow-x-auto pb-4">
            {partnerLogos.map((src) => (
              <div key={src} className="relative h-8 md:h-10 w-20 md:w-28 flex-shrink-0">
                <Image
                  src={src}
                  alt="Partner logo"
                  fill
                  className="object-contain opacity-70 hover:opacity-100 transition-opacity duration-300"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest mb-6 text-white/60">
              Pages
            </h3>
            <ul className="space-y-3">
              {pageLinks.map((link) => (
                <li key={link.href}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-lg hover:text-[#d2ff00] transition-colors duration-300"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-lg hover:text-[#d2ff00] transition-colors duration-300"
                    >
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-widest mb-6 text-white/60">
              Social
            </h3>
            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg hover:text-[#d2ff00] transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/20 text-sm text-white/60">
          <p>© 2026 Lando Norris. All rights reserved</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="hover:text-[#d2ff00] transition-colors duration-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#d2ff00] transition-colors duration-300">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
