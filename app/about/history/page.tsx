import type { Metadata } from "next";
import SplitPageLayout from "@/components/SplitPageLayout";
import PuntlandHero from "@/components/PuntlandHero";
import { PageBody } from "@/components/PageContent";
import SectorImageCycle from "@/components/SectorImageCycle";
export const metadata: Metadata = {
  title: "Our History | PDIB",
  description:
    "The story of the Puntland Development & Investment Bank — advancing Puntland’s development agenda through long-term capital.",
};

const intro =
  "How PDIB grew into a trusted partner for enterprises, communities, and institutions across Puntland.";

const serviceItems = [
  {
    title: "Loans and Financing",
    body: "Loan products tailored for businesses, agriculture, and infrastructure projects.",
  },
  {
    title: "Financial Advisory",
    body: "Guidance for entrepreneurs and businesses on financial management and operational efficiency.",
  },
  {
    title: "Capacity Building",
    body: "Training and development for local financial institutions and businesses.",
  },
];

const governanceItems = [
  {
    title: "Corporate Governance",
    body: "Transparency and accountability through a structured governance framework.",
  },
  {
    title: "Risk Management",
    body: "Risk assessment and management that protect the Bank’s financial health.",
  },
  {
    title: "Capacity Building",
    body: "Training and development that strengthen the wider economic landscape.",
  },
];

function HistoryTopics({
  eyebrow,
  title,
  intro,
  items,
  tone,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  items: { title: string; body: string }[];
  tone: "white" | "mist";
}) {
  return (
    <section
      className={`px-8 py-14 sm:px-12 sm:py-16 lg:px-14 lg:py-20 xl:px-16 ${
        tone === "mist" ? "bg-[#f4f7f6]" : "bg-white"
      }`}
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-[12px] font-bold tracking-[0.18em] text-[#036522] uppercase">
          {eyebrow}
        </p>
        <h2 className="mt-3 max-w-[18ch] font-sans text-[28px] leading-tight font-normal tracking-tight text-[#163a63] sm:text-[34px]">
          {title}
        </h2>
        <p className="mt-4 max-w-2xl text-[15px] leading-[1.65] text-[#5c6b7a] sm:text-[16px]">
          {intro}
        </p>
        <ol className="mt-10 grid list-none gap-px border border-[#e3e7ea] bg-[#e3e7ea] p-0 md:grid-cols-3">
          {items.map((item, index) => (
            <li key={item.title} className="bg-white px-6 py-7 sm:px-7 sm:py-8">
              <span className="text-[13px] font-semibold tracking-[0.14em] text-[#036522]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-[18px] leading-snug font-semibold tracking-tight text-[#163a63]">
                {item.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-[#5c6b7a]">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function HistoryPage() {
  return (
    <SplitPageLayout
      title="Our History"
      intro={intro}
      eyebrow="About us"
      heroBanner
      heroSlot={<PuntlandHero />}
    >
      <div className="divide-y divide-black/10 border-t border-black/10">
        <section className="bg-white px-8 py-10 sm:px-12 lg:px-14 lg:py-14 xl:px-16">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <SectorImageCycle />
            <PageBody>
              <p>
                PDIB was established to advance Puntland&apos;s development agenda
                by mobilizing long-term capital for productive sectors. From the
                outset, the Bank was created to bridge financing gaps that
                conventional lenders could not fill — supporting projects that
                create jobs, raise productivity, and strengthen the regional
                economy.
              </p>
              <p>
                Over time, the Bank has grown into a trusted partner for
                enterprises, communities, and institutions investing in inclusive,
                sustainable growth across Puntland. Its portfolio and partnerships
                have expanded alongside the region&apos;s priorities — from
                fisheries and agriculture to energy, infrastructure, and
                enterprise development.
              </p>
              <p>
                Today, PDIB continues that mandate as Puntland&apos;s leading
                development finance institution — where investment meets
                development.
              </p>
            </PageBody>
          </div>
        </section>

        <HistoryTopics
          eyebrow="Services"
          title="Services Offered"
          intro="PDIB supports businesses, institutions, and communities with financing and advisory solutions that strengthen Puntland’s productive economy."
          items={serviceItems}
          tone="white"
        />

        <HistoryTopics
          eyebrow="Governance"
          title="Governance and Management"
          intro="Strong oversight, risk discipline, and continuous capability building keep PDIB accountable as it delivers on its development mandate."
          items={governanceItems}
          tone="mist"
        />
      </div>
    </SplitPageLayout>
  );
}
