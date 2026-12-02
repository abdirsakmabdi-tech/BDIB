import Reveal from "@/components/Reveal";

const offers = [
  {
    id: "loans-financing",
    title: "Loans and Financing",
  },
  {
    id: "financial-advisory",
    title: "Financial Advisory",
  },
  {
    id: "capacity-building",
    title: "Capacity Building",
  },
  {
    id: "risk-management",
    title: "Risk Management",
  },
];

export default function BuildingInfrastructure() {
  return (
    <section
      id="services-offered"
      className="bg-pdib-primary/20 px-8 py-16 text-[#163a63] sm:px-14 sm:py-20 lg:px-24 lg:py-24"
    >
      <Reveal>
        <h2 className="font-sans text-[32px] leading-[1.15] font-normal tracking-tight sm:text-[40px] lg:text-[44px]">
          What we Offer
        </h2>

        <ul className="mt-14 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
          {offers.map((item) => (
            <li key={item.id} id={item.id} className="scroll-mt-28">
              <article className="flex h-full min-h-[160px] flex-col bg-[#1d4f91] px-6 py-6 sm:min-h-[180px] sm:px-7 sm:py-7">
                <h3 className="font-sans text-[22px] leading-snug font-normal tracking-tight text-white sm:text-[24px]">
                  {item.title}
                </h3>
              </article>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
