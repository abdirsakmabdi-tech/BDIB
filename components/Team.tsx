import Image from "next/image";
import Link from "next/link";
import { executiveMembers, type Member } from "@/lib/team";

export default function Team() {
  return (
    <section
      id="our-team"
      className="scroll-mt-28 bg-[#f2f1eb] px-8 py-14 sm:px-14 sm:py-16 lg:px-24 lg:py-20"
    >
      <div className="max-w-3xl">
        <h2 className="font-sans text-[22px] leading-[1.15] font-bold tracking-tight text-[#1a2036] sm:text-[26px]">
          Our team
        </h2>
      </div>

      <div className="mt-10 sm:mt-12">
        <h3 className="font-sans text-[20px] leading-[1.15] font-bold tracking-tight text-[#1a2036] sm:text-[22px]">
          Executive management
        </h3>
        <p className="mt-2 max-w-2xl text-[14px] leading-snug text-[#1a2036]/75 sm:text-[15px]">
          Day-to-day leadership delivering PDIB’s financing mandate and
          long-term direction.
        </p>

        <ul className="mt-8 list-none p-0">
          {executiveMembers.map((member) => (
            <li key={member.slug} className="min-w-0">
              <MemberSpotlightCard member={member} />
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-10 sm:mt-12">
        <Link
          href="/team"
          className="inline-flex text-[14px] font-medium text-[#1a2036] underline-offset-4 transition-opacity hover:underline"
        >
          View full team
        </Link>
      </div>
    </section>
  );
}

function MemberSpotlightCard({ member }: { member: Member }) {
  const linkedin = member.linkedin?.trim();
  const fullQuote =
    member.bio?.[0] ??
    member.detail ??
    "Leading PDIB’s mandate for sustainable investment and economic transformation.";
  const quote =
    fullQuote.length > 280 ? `${fullQuote.slice(0, 277).trimEnd()}…` : fullQuote;

  return (
    <article className="relative overflow-hidden rounded-[1.75rem] bg-[#ebeae4]">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.55fr)] lg:items-stretch">
        <div className="order-2 flex flex-col justify-center p-5 sm:p-6 lg:order-1 lg:p-7 xl:p-8">
          <div className="flex h-full flex-col rounded-[1.25rem] bg-[#d8d3e8] px-5 py-6 sm:px-6 sm:py-7 lg:px-7 lg:py-8">
            <Link
              href={`/team/${member.slug}`}
              className="group block"
              aria-label={`${member.name}, ${member.role}`}
            >
              <h4 className="font-sans text-[22px] leading-[1.15] font-bold tracking-tight text-[#1a2036] transition-opacity group-hover:opacity-80 sm:text-[26px]">
                {member.name}
              </h4>
              <p className="mt-2 text-[14px] leading-snug text-[#1a2036]/80 sm:text-[15px]">
                {member.role}
              </p>
              <p className="mt-5 text-[13px] leading-[1.55] text-[#1a2036]/85 sm:mt-6 sm:text-[14px]">
                “{quote}”
              </p>
            </Link>

            {linkedin ? (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on LinkedIn`}
                className="mt-6 inline-flex w-fit items-center gap-2 text-[#1a2036] transition-opacity hover:opacity-70"
              >
                <LinkedInIcon />
                <span className="text-[13px] font-medium tracking-tight">
                  LinkedIn
                </span>
              </a>
            ) : null}
          </div>
        </div>

        <div className="relative order-1 min-h-[320px] sm:min-h-[380px] lg:order-2 lg:min-h-[440px]">
          <Link
            href={`/team/${member.slug}`}
            className="absolute inset-0 block"
            aria-label={`Read ${member.name} biography`}
          >
            <Image
              src={member.src}
              alt={member.name}
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover object-[center_12%] transition-transform duration-700 hover:scale-[1.02]"
            />
          </Link>

          <div className="pointer-events-none absolute top-5 right-5 z-10 sm:top-6 sm:right-6">
            <span className="inline-flex rounded-full border border-[#1a2036]/85 bg-[#ebeae4]/90 px-3.5 py-1.5 text-[11px] font-medium tracking-tight text-[#1a2036] backdrop-blur-sm sm:text-[12px]">
              President · PDIB
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.2488 9.20478V20H3.60617V9.20478H7.2488ZM7.48761 5.86557C7.48761 6.90339 6.69795 7.73114 5.42748 7.73114H5.4243H5.40201C4.17931 7.73114 3.38965 6.92534 3.38965 5.86557C3.38965 4.8058 4.2016 4 5.44977 4C6.69795 4 7.46532 4.8058 7.48761 5.86557ZM13.1304 20.0004H9.48779C9.48779 20.0004 9.53555 10.2179 9.48779 9.20514H13.1304V10.7309C13.6161 9.99554 14.4829 8.95117 16.4132 8.95117C18.8109 8.95117 20.6099 10.4938 20.6099 13.8111V20.0004H16.9673V14.2249C16.9673 12.7732 16.4387 11.7824 15.1205 11.7824C14.1143 11.7824 13.5157 12.4503 13.2514 13.0962C13.1527 13.3251 13.1304 13.648 13.1304 13.971V20.0004Z"
      />
    </svg>
  );
}
