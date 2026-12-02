import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/Reveal";

const focusAreas = [
  {
    label: "Fisheries",
    title: "Fisheries (the Blue Economy)",
    blurb: "Financing coastal livelihoods and the Blue Economy across Puntland.",
    href: "/fisheries",
    src: "/slides/fisheries-boat.jpg",
    alt: "A fisherman holding a large catch on a beach with fish laid out on an orange tarp",
    imageClass: "object-cover object-center",
  },
  {
    label: "Agriculture",
    title: "Agriculture Financing",
    blurb: "Supporting farmers and agribusiness that grow local production.",
    href: "/agriculture",
    src: "/slides/agriculture-aerial.jpg",
    alt: "Aerial view of a dense coastal palm grove beside a sandy shoreline and the sea",
  },
  {
    label: "Livestock",
    title: "Livestock Financing",
    blurb: "Backing pastoral livelihoods and livestock value chains across Puntland.",
    href: "/livestock",
    src: "/slides/livestock-herd.jpg",
    alt: "Camels grazing among green shrubs in a bright pastoral landscape",
    imageClass: "object-cover object-[center_72%]",
  },
  {
    label: "Tourism",
    title: "Tourism Financing",
    blurb: "Growing tourism experiences that showcase Puntland’s coastline.",
    href: "/tourism",
    src: "/slides/tourism-puntland.jpg",
    alt: "Aerial view of a busy turquoise beach with tents, banners, and boats",
    imageClass: "object-cover object-[center_75%]",
  },
  {
    label: "Education",
    title: "Education Financing",
    blurb: "Investing in schools, skills, and learning opportunities for communities.",
    href: "/education-financing",
    src: "/slides/education-financing-card.jpg",
    alt: "A student in a cream hijab with henna on her hand among classmates",
  },
  {
    label: "Renewable Energy",
    title: "Renewable Energy",
    blurb: "Expanding clean power solutions that strengthen energy access.",
    href: "/renewable-energy",
    src: "/slides/renewable-energy-card.jpg",
    alt: "A solar panel array on a grassy hillside under a cloudy sky",
  },
  {
    label: "Social Infrastructure",
    title: "Social infrastructure",
    blurb: "Building roads, bridges, ports, and airports that connect communities.",
    href: "/social-infrastructure",
    src: "/slides/social-infrastructure.jpg",
    alt: "Aerial view of a port pier, vessels, and a coastal city along turquoise water",
  },
  {
    label: "Export & Manufacturing",
    title: "Export and manufacturing",
    blurb: "Helping producers scale trade and manufacturing for regional markets.",
    href: "/export-and-manufacturing",
    src: "/slides/export-manufacturing-hero.jpg",
    alt: "Garacad Port — aerial view of the harbor and coastal facilities",
  },
  {
    label: "Digital Economy",
    title: "Digital Economy",
    blurb: "Enabling digital services, connectivity, and tech-led enterprise.",
    href: "/digital-economy",
    src: "/slides/digital-economy.jpg",
    alt: "Server aisle in a modern data center",
  },
  {
    label: "Health",
    title: "Health Financing",
    blurb: "Strengthening healthcare access and essential health services.",
    href: "/health-financing",
    src: "/slides/health-financing-card.jpg",
    alt: "Pharmacists assisting a customer at a pharmacy counter stocked with medicines",
  },
  {
    label: "Mining & Natural Resources",
    title: "Mining & Natural Resources",
    blurb: "Supporting responsible development of natural resource opportunities.",
    href: "/mining-natural-resources",
    src: "/slides/mining-natural-resources.jpg",
    alt: "Heavy machinery working in an open mining quarry",
  },
  {
    label: "Women & Youth",
    title: "Women and Youth Led Business",
    blurb: "Financing enterprises led by women and young entrepreneurs.",
    href: "/women-youth-led-business",
    src: "/slides/women-youth-card.jpg",
    alt: "A woman entrepreneur smiling in her textile shop",
  },
  {
    label: "Diaspora",
    title: "Diaspora Investment",
    blurb: "Channeling diaspora capital into productive investment across Puntland.",
    href: "/diaspora",
    src: "/slides/diaspora-flag.jpg",
    alt: "Three women holding the Puntland flag at a diaspora gathering",
    imageClass: "object-cover object-[center_18%]",
  },
] as const;

type FocusArea = (typeof focusAreas)[number];

function SectorPromoCard({ area }: { area: FocusArea }) {
  const imageClass =
    "imageClass" in area && typeof area.imageClass === "string"
      ? area.imageClass
      : "object-cover";

  return (
    <article className="h-full">
      <Link
        href={area.href}
        aria-label={`${area.label}: ${area.title}`}
        className="group flex h-full flex-col"
      >
        <div className="relative aspect-square w-full overflow-hidden bg-[#002345]">
          <Image
            src={area.src}
            alt={area.alt}
            fill
            sizes="(max-width: 640px) 100vw, 33vw"
            className={imageClass}
          />
          <h3 className="absolute inset-x-0 bottom-0 z-[2] bg-[#163a63]/80 px-5 py-3 text-[16px] leading-snug font-semibold text-white sm:px-8 sm:text-[18px]">
            {area.title}
          </h3>
        </div>
        <div className="flex flex-1 flex-col gap-3 px-5 pt-5 pb-7 sm:px-8 sm:pt-6 sm:pb-8">
          <p className="line-clamp-2 min-h-[52px] text-[16px] leading-[26px] text-[#757575] lg:min-h-[56px] lg:text-[18px] lg:leading-7">
            {area.blurb}
          </p>
          <span className="inline-flex w-fit self-start text-[16px] font-medium text-pdib-primary underline decoration-pdib-primary underline-offset-4 transition-colors duration-200 group-hover:text-pdib-primary-hover group-hover:decoration-pdib-primary-hover">
            Learn More
          </span>
        </div>
      </Link>
    </article>
  );
}

export default function WhatWeDo() {
  return (
    <section id="what-we-do" className="bg-white">
      <div className="px-8 pt-14 pb-6 sm:px-14 sm:pt-16 sm:pb-8 lg:px-24 lg:pt-20">
        <Reveal>
          <h2 className="font-sans text-[28px] leading-tight font-normal tracking-tight text-[#163a63] sm:text-[34px]">
            Priority Sectors
          </h2>
        </Reveal>
      </div>

      <div
        id="focus-areas"
        className="scroll-mt-28 px-8 pb-14 sm:px-14 sm:pb-16 lg:px-24 lg:pb-20"
      >
        <div className="grid grid-cols-1 items-stretch gap-y-10 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8">
          {focusAreas.map((area) => (
            <Reveal key={area.label} className="h-full">
              <SectorPromoCard area={area} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
