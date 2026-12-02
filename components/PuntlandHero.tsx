import Image from "next/image";

const chips = [
  {
    label: "Livestock",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 7C3 7 2 6 2 4c2 0 3 1 4 2M19 7c2 0 3-1 3-3-2 0-3 1-4 2M6 7h12l1 5c0 4-3 7-7 7s-7-3-7-7z" />
        <circle cx="9.5" cy="15" r=".6" />
        <circle cx="14.5" cy="15" r=".6" />
      </svg>
    ),
  },
  {
    label: "Agriculture",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21v-9M12 12c0-4-3-6-7-6 0 4 3 6 7 6zM12 15c0-3 2-5 6-5 0 3-2 5-6 5z" />
      </svg>
    ),
  },
  {
    label: "Blue economy",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 12c3-5 9-6 13-3l5-3v12l-5-3c-4 3-10 2-13-3z" />
        <circle cx="8" cy="11" r=".6" />
      </svg>
    ),
  },
  {
    label: "Renewable energy",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" />
      </svg>
    ),
  },
  {
    label: "Infrastructure",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M8 3 4 21M16 3l4 18M12 4v3M12 11v3M12 18v3" />
      </svg>
    ),
  },
  {
    label: "SMEs",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 21h18M5 21V9h6v12M13 21V4h6v17M7 12h2M7 15h2M15 8h2M15 12h2M15 16h2" />
      </svg>
    ),
  },
];

export default function PuntlandHero() {
  return (
    <section className="bg-[#d4f5dc]">
      <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-3.5 px-5 py-5 sm:gap-6 sm:px-8 sm:py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 flex-1">
          <h2 className="text-[clamp(22px,2.6vw,32px)] leading-[1.1] font-bold tracking-tight text-[#14306b]">
            Invest in <span className="text-[#2e8b2e]">Puntland</span>
          </h2>
          <p className="mt-2 max-w-[46ch] text-[16px] leading-[1.45] text-[#3b4a66]">
            Financing growth in livestock, farming, fisheries, energy,
            infrastructure and small business.
          </p>
          <ul className="mt-4 flex list-none flex-wrap gap-2 p-0 sm:mt-[18px] sm:gap-4">
            {chips.map((chip) => (
              <li
                key={chip.label}
                className="flex w-[56px] flex-col items-center gap-1 text-center text-[10px] leading-[1.2] font-semibold text-[#14306b] sm:w-[74px] sm:text-[12px]"
              >
                <span className="grid size-7 place-items-center rounded-full border-2 border-[#2e8b2e] bg-white text-[#2e8b2e] sm:size-[38px] [&_svg]:size-4 sm:[&_svg]:size-[22px] [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:[stroke-width:1.8] [&_svg]:[stroke-linecap:round] [&_svg]:[stroke-linejoin:round]">
                  {chip.icon}
                </span>
                {chip.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative -mx-5 aspect-[330/360] w-[calc(100%+2.5rem)] sm:-mx-8 sm:w-[calc(100%+4rem)] lg:mx-0 lg:w-[460px] lg:shrink-0">
          <Image
            src="/puntland-hero/puntland-map.webp"
            alt="Map of Puntland with Bosaso and Garacad ports"
            fill
            priority
            sizes="(min-width: 1024px) 460px, 100vw"
            className="object-contain"
          />
          <span className="absolute top-[6%] right-0 rounded-full bg-white px-2.5 py-0.5 text-[12px] font-bold text-[#14306b] shadow-[0_1px_4px_rgba(0,0,0,0.25)]">
            Bosaso Port
          </span>
          <span className="absolute top-[44%] right-0 rounded-full bg-white px-2.5 py-0.5 text-[12px] font-bold text-[#14306b] shadow-[0_1px_4px_rgba(0,0,0,0.25)]">
            Garacad Port
          </span>
        </div>
      </div>
    </section>
  );
}
