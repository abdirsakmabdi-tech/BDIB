"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const images = [
  {
    src: "/slides/fisheries-boat.jpg",
    alt: "A fisherman holding a large catch on a beach",
    className: "object-cover object-center",
  },
  {
    src: "/slides/agriculture-aerial.jpg",
    alt: "Aerial view of a coastal palm grove beside the sea",
    className: "object-cover object-center",
  },
  {
    src: "/slides/livestock-herd.jpg",
    alt: "Camels grazing among green shrubs",
    className: "object-cover object-center",
  },
  {
    src: "/slides/tourism-puntland.jpg",
    alt: "Aerial view of a busy turquoise beach",
    className: "object-cover object-[center_75%]",
  },
  {
    src: "/slides/education-financing-card.jpg",
    alt: "A student among classmates",
    className: "object-cover object-center",
  },
  {
    src: "/slides/renewable-energy-card.jpg",
    alt: "A solar panel array on a grassy hillside",
    className: "object-cover object-center",
  },
  {
    src: "/slides/social-infrastructure.jpg",
    alt: "Aerial view of a port pier and coastal city",
    className: "object-cover object-center",
  },
  {
    src: "/slides/export-manufacturing-hero.jpg",
    alt: "Aerial view of Garacad Port",
    className: "object-cover object-center",
  },
  {
    src: "/slides/digital-economy.jpg",
    alt: "Server aisle in a modern data center",
    className: "object-cover object-center",
  },
  {
    src: "/slides/health-financing-card.jpg",
    alt: "Pharmacists assisting a customer at a pharmacy counter",
    className: "object-cover object-center",
  },
  {
    src: "/slides/mining-natural-resources.jpg",
    alt: "Heavy machinery working in an open mining quarry",
    className: "object-cover object-center",
  },
  {
    src: "/slides/women-youth-card.jpg",
    alt: "A woman entrepreneur in her textile shop",
    className: "object-cover object-center",
  },
  {
    src: "/slides/diaspora-flag.jpg",
    alt: "Three women holding the Puntland flag",
    className: "object-cover object-[center_18%]",
  },
];

export default function SectorImageCycle() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % images.length);
    }, 4000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="relative min-h-[260px] w-full overflow-hidden sm:min-h-[320px] lg:h-full lg:min-h-[420px]">
      {images.map((image, i) => (
        <Image
          key={image.src}
          src={image.src}
          alt={i === index ? image.alt : ""}
          fill
          priority={i === 0}
          sizes="(min-width: 1024px) 46vw, 100vw"
          className={`${image.className} transition-opacity duration-700 ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
