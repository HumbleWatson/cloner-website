import Image from "next/image";

interface GalleryImage {
  type: "image";
  src: string;
  caption: string;
  badge?: string;
  crossedFlags?: boolean;
}

interface GalleryQuote {
  type: "quote";
  text: string;
}

type GalleryItem = GalleryImage | GalleryQuote;

const galleryItems: GalleryItem[] = [
  {
    type: "image",
    src: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68302baa04b14a1ca33c0b25_ln-home-horiz-1.webp",
    caption: "Qatar, 2024",
  },
  {
    type: "image",
    src: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68302baab12220595c8223b3_ln-home-horiz-2.webp",
    caption: "FIA Prize Giving, 2024",
  },
  {
    type: "quote",
    text: "It doesn't matter where you start, it's how you progress from there.",
  },
  {
    type: "image",
    src: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68302babcf12f0111d96322e_ln-home-horiz-3.webp",
    caption: "Miami GP, 2024",
  },
  {
    type: "image",
    src: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68302baa798e2cc6e02ac38a_ln-home-horiz-4.webp",
    caption: "Monaco, 2023",
  },
  {
    type: "image",
    src: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68da85d632bfefc552a0faac_Britain-25%20(1).webp",
    caption: "Britain, 2025",
    badge: "1",
    crossedFlags: true,
  },
  {
    type: "image",
    src: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68302baa14a96f3cdd2f9a95_ln-home-horiz-6.webp",
    caption: "Battersea, 2024",
  },
  {
    type: "image",
    src: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68302bab3ee6e26b1f434a7d_ln-home-horiz-7.webp",
    caption: "High Performance Gala, 2024",
  },
  {
    type: "image",
    src: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68302baaedf821dd2e3a7c74_ln-home-horiz-8.webp",
    caption: "Barcelona, 2024",
  },
  {
    type: "quote",
    text: "Since I was 7 years old and had my first experience with kart racing, I've worked tirelessly to make that dream come true.",
  },
  {
    type: "image",
    src: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68302babb87c5f19ec131093_ln-home-horiz-9.webp",
    caption: "Austria, 2020",
  },
  {
    type: "image",
    src: "https://cdn.prod.website-files.com/67b5a02dc5d338960b17a7e9/68302bab4f762cdbc5e93415_ln-home-horiz-10.webp",
    caption: "US, 2024",
  },
];

function SignatureSquiggle() {
  return (
    <svg
      viewBox="0 0 120 30"
      className="h-8 w-32 text-[#d2ff00]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5 20 Q15 5 25 15 T45 10 T65 18 T85 8 T105 16 T115 12"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M115 12 Q118 8 120 14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CrossedFlagsIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 text-white"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 21V4l8 3-8 3" />
      <path d="M12 7l8 3-8 3" />
    </svg>
  );
}

export default function ImageGallery() {
  return (
    <section className="bg-[#101400]">
      <div className="h-[500vh]">
        <div className="sticky top-0 h-screen overflow-x-auto">
          <div className="flex h-full items-center gap-8 px-8 md:px-16">
            {galleryItems.map((item, i) => {
              if (item.type === "quote") {
                return (
                  <div
                    key={i}
                    className="flex w-[80vw] flex-shrink-0 flex-col items-center justify-center px-8 text-center md:w-[50vw]"
                  >
                    <blockquote className="max-w-lg font-serif text-2xl italic leading-snug text-white md:text-3xl lg:text-4xl">
                      &ldquo;{item.text}&rdquo;
                    </blockquote>
                    <div className="mt-8">
                      <SignatureSquiggle />
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={i}
                  className="flex w-[80vw] flex-shrink-0 flex-col md:w-[55vw]"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded md:aspect-[16/10]">
                    <Image
                      src={item.src}
                      alt={item.caption}
                      fill
                      className="object-cover"
                      loading="lazy"
                      sizes="(max-width: 768px) 80vw, 55vw"
                    />
                    {item.badge && (
                      <div className="absolute left-4 top-4 flex items-center gap-2">
                        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d2ff00] text-lg font-bold text-[#101400]">
                          {item.badge}
                        </span>
                        {item.crossedFlags && <CrossedFlagsIcon />}
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                      <span className="text-sm font-medium uppercase tracking-wide text-white">
                        {item.caption}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
