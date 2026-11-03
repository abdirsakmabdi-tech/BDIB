import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SplitPageLayout from "@/components/SplitPageLayout";
import { executiveMembers, type Member } from "@/lib/team";

export const metadata: Metadata = {
  title: "Our Team | PDIB",
  description:
    "Meet the Puntland Development & Investment Bank executive leadership.",
};

const intro =
  "PDIB is led by experienced professionals committed to financing sustainable growth and shared opportunity across Puntland.";

export default function TeamPage() {
  return (
    <SplitPageLayout
      title="Our team"
      intro={intro}
      eyebrow="About us"
      heroVariant="solid"
    >
      <article className="bg-[#f4f5f0] px-8 pt-14 pb-8 sm:px-12 sm:pt-16 sm:pb-10 lg:px-14 xl:px-16">
        <div className="max-w-2xl">
          <h2 className="font-sans text-[clamp(18px,1.8vw,22px)] leading-[1.25] font-bold tracking-tight text-pdib-title">
            The Faces Behind Our Mission
          </h2>
          <span
            aria-hidden="true"
            className="mt-4 block h-1 w-12 rounded-full bg-[#23ba4a]"
          />
          <p className="mt-5 text-[15px] leading-[1.65] text-pdib-text sm:text-[16px]">
            {intro} Our executive leadership delivers day-to-day strategy and
            operations for PDIB&apos;s development mandate.
          </p>
        </div>
      </article>

      <section
        id="management-team"
        className="scroll-mt-28 bg-[#f4f5f0] px-8 pb-20 sm:px-12 sm:pb-24 lg:px-14 xl:px-16"
      >
        <h2 className="font-sans text-[clamp(18px,1.8vw,22px)] leading-[1.25] font-semibold tracking-tight text-pdib-title">
          Executive leadership
        </h2>
        <ul className="mt-8 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 lg:gap-7">
          {executiveMembers.map((member) => (
            <li key={member.slug}>
              <MemberCard member={member} />
            </li>
          ))}
        </ul>
      </section>
    </SplitPageLayout>
  );
}

function MemberCard({ member }: { member: Member }) {
  return (
    <Link
      href={`/team/${member.slug}`}
      className="group relative flex flex-col"
      aria-label={`${member.name}, ${member.role}`}
    >
      <div className="relative flex aspect-[3/4] min-h-[320px] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#5a6b52] sm:min-h-[360px]">
        <Image
          src={member.src}
          alt={member.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover object-[center_18%] transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-3">
        <p className="font-sans text-[15px] leading-snug font-semibold tracking-tight text-pdib-title">
          {member.name}
        </p>
        <p className="mt-0.5 text-[13px] leading-snug text-pdib-text">
          {member.role} | Puntland Development &amp; Investment Bank (PDIB)
        </p>
      </div>
    </Link>
  );
}
