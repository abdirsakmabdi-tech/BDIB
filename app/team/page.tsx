import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import PageBreadcrumb from "@/components/PageBreadcrumb";
import { executiveMembers, type Member } from "@/lib/team";

export const metadata: Metadata = {
  title: "Our Team | PDIB",
  description:
    "Meet the Puntland Development & Investment Bank executive leadership.",
};

const intro =
  "PDIB is led by experienced professionals committed to financing sustainable growth and shared opportunity across Puntland.";

export default function TeamPage() {
  const leader = executiveMembers[0];
  const quote =
    "Connecting global capital with local opportunities and advancing inclusive, resilient and sustainable economic development.";

  return (
    <main className="min-h-svh bg-white">
      <Header />
      <div className="pt-[76px] lg:pt-[84px]">
        <PageBreadcrumb current="Our team" variant="bar" />

        {leader ? (
          <section className="relative overflow-hidden bg-white text-[#1a1a1a]">
            <div className="relative mx-auto grid max-w-[1180px] items-end gap-6 px-6 pt-10 sm:px-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)] lg:gap-4 lg:px-14 lg:pt-0">
              <div className="max-w-xl pb-4 lg:py-16 lg:pb-20">
                <blockquote>
                  <p className="font-sans text-[16px] leading-[1.45] font-medium tracking-tight text-[#1a1a1a] sm:text-[18px] lg:text-[20px]">
                    “{quote}”
                  </p>
                </blockquote>
                <p className="mt-6 text-[13px] font-semibold tracking-tight text-[#1a1a1a]">
                  {leader.name}
                </p>
                <p className="mt-1 max-w-[28ch] text-[13px] leading-snug text-[#5c5c5c]">
                  {leader.role}, Puntland Development &amp; Investment Bank
                </p>
              </div>
              <div className="relative h-[360px] w-full sm:h-[440px] lg:h-[520px]">
                <div
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-white to-transparent sm:w-24"
                />
                <Image
                  src={leader.src}
                  alt={leader.name}
                  fill
                  priority
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover object-[center_18%]"
                />
              </div>
            </div>
          </section>
        ) : null}

        <section className="border-t border-black/15 bg-white px-6 py-14 sm:px-10 lg:px-16 lg:py-20">
          <div className="mx-auto max-w-[1180px]">
            <h1 className="font-sans text-[32px] leading-tight font-semibold tracking-tight text-[#1a1a1a] sm:text-[40px]">
              Leadership Team
            </h1>
            <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#444]">
              {intro}
            </p>
            <ul className="mt-12 grid list-none grid-cols-1 gap-x-8 gap-y-12 p-0 sm:grid-cols-2 lg:grid-cols-4">
              {executiveMembers.map((member) => (
                <li key={member.slug}>
                  <MemberCard member={member} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}

function MemberCard({ member }: { member: Member }) {
  return (
    <article>
      <div className="relative aspect-[4/5] overflow-hidden bg-[#e7eef3]">
        <Image
          src={member.src}
          alt={member.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover object-[center_12%]"
        />
      </div>
      <h2 className="mt-4 font-sans text-[16px] leading-snug font-medium tracking-tight text-[#2c2c2c]">
        {member.name}
      </h2>
      <p className="mt-1 text-[14px] leading-snug text-[#5c5c5c]">
        {member.role}
      </p>
      <Link
        href={`/team/${member.slug}`}
        className="mt-5 inline-flex rounded-md border border-[#1a1a1a] px-5 py-2 text-[14px] font-medium tracking-tight text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-white"
      >
        View Bio
      </Link>
    </article>
  );
}
