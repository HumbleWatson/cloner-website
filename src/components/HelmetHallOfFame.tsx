import Image from "next/image";
import Link from "next/link";

interface HelmetData {
  name: string;
  year: string;
  baseId: string;
  hoverId: string;
}

const helmetSlug = (name: string, year: string): string => {
  const s = name.toLowerCase().replace(/\s+/g, "-");
  return `In-helm-${year}-${s}`;
};

const helmets: HelmetData[] = [
  { name: "Season", year: "2025", baseId: "68305b3e6c7ab86033cf172c", hoverId: "68305b411c575b2f777125f6" },
  { name: "Discoball", year: "2025", baseId: "68305b2259159e5170d2b923", hoverId: "68305b24037a1e7681195c20" },
  { name: "Dark Glitter", year: "2025", baseId: "68305aff4692de3e7ea12251", hoverId: "68305b03644c91f0a8de407b" },
  { name: "Season", year: "2024", baseId: "68305aeac44aa40f7bda5460", hoverId: "68305af56183c37dfd14ff3f" },
  { name: "Porcelain", year: "2024", baseId: "68305acf3fccf71c6d72607b", hoverId: "68305ad3a594ec37bd1d32cb" },
  { name: "Japan", year: "2024", baseId: "68305a980c399022066600a6", hoverId: "68305a9b1716264ea006064b" },
  { name: "GIF", year: "2024", baseId: "68305a7d4e96d5f8f44f7803", hoverId: "68305a8e13a9b59a5e99cafe" },
  { name: "Dark Mode", year: "2024", baseId: "68305a59417d51c0a58c32c6", hoverId: "68305a5cdaa389d0c080afc7" },
  { name: "Race", year: "2023", baseId: "68305a459178b78319e05b55", hoverId: "68305a47417d51c0a58c28a6" },
  { name: "Las Vegas", year: "2023", baseId: "68305a2e3fccf71c6d71e5a8", hoverId: "68305a3053985f797745cdfc" },
  { name: "Chrome", year: "2023", baseId: "68305a153de4a824d397d21d", hoverId: "68305a175a720573cbd3000f" },
  { name: "Beachball", year: "2023", baseId: "683053f61b468e794507c0a7", hoverId: "683053fb6e004f8218de7f11" },
  { name: "Basketball", year: "2022", baseId: "683052a8a475dfa06075ca17", hoverId: "683052ab1073a33331767d2a" },
  { name: "Season", year: "2021", baseId: "68305038652a87f86290bf3b", hoverId: "68305b57817f019bc368a7b6" },
  { name: "Silverstone", year: "2020", baseId: "68305203f28384dcf8ef81cb", hoverId: "68305223cddca8f1ea359a7a" },
  { name: "Season", year: "2019", baseId: "68305139c5020a27624aa793", hoverId: "6830513c652a87f862917de3" },
];

const cdn = "https://cdn.prod.website-files.com/67d97a68478fe87e30c67abe";

function helmetCard({ name, year, baseId, hoverId }: HelmetData) {
  const slug = helmetSlug(name, year);

  return (
    <div
      key={`${name}-${year}`}
      className="group relative overflow-hidden rounded-xl bg-white/5"
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={`${cdn}/${baseId}_${slug}-base.webp`}
          alt={`${name} ${year} helmet`}
          fill
          className="object-cover transition-all duration-[0.75s] group-hover:scale-110"
          style={{ transitionTimingFunction: "cubic-bezier(0.65, 0.05, 0, 1)" }}
          loading="lazy"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        <Image
          src={`${cdn}/${hoverId}_${slug}-hover.webp`}
          alt={`${name} ${year} helmet hover`}
          fill
          className="absolute inset-0 object-cover opacity-0 transition-all duration-[0.75s] group-hover:opacity-100 group-hover:scale-110"
          style={{ transitionTimingFunction: "cubic-bezier(0.65, 0.05, 0, 1)" }}
          loading="lazy"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white">{name}</h3>
        <p className="text-sm text-gray-400">{year}</p>
      </div>
    </div>
  );
}

export default function HelmetHallOfFame() {
  return (
    <section className="bg-[#101400] px-4 py-20 sm:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12">
          <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Helmets
          </h2>
          <h2 className="text-4xl font-bold tracking-tight text-[#d2ff00] sm:text-5xl lg:text-6xl">
            Hall of Fame
          </h2>
          <p className="mt-4 max-w-2xl text-base text-gray-400 sm:text-lg">
            Each season, Lando debuts special helmet designs for races around
            the world. From fan-favorite classics to wild one-off creations,
            explore the full collection of his iconic lids.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {helmets.map(helmetCard)}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/on-track"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#d2ff00] transition-colors hover:text-white"
          >
            See more helmets and highlights from Lando on the track
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              className="transition-transform group-hover:translate-x-1"
            >
              <path
                d="M6 12L10 8L6 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
