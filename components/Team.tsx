import Image from "next/image";
import Link from "next/link";
import { executiveMembers } from "@/lib/team";

export default function Team() {
  const leader = executiveMembers[0];
  if (!leader) return null;

  const bio =
    leader.bio?.[0] ??
    leader.detail ??
    "Leading PDIB’s mandate for sustainable investment and economic transformation.";
  const linkedin = leader.linkedin?.trim();

  return (
    <section
      id="our-team"
      className="scroll-mt-28 border-t border-black/10 bg-white px-8 py-14 sm:px-14 sm:py-16 lg:px-24 lg:py-20"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden bg-[#e7eef3]">
          <Image
            src={leader.src}
            alt={leader.name}
            fill
            sizes="260px"
            className="object-cover object-[center_12%]"
          />
        </div>

        <div className="border border-[#e3e7ea] bg-white px-6 py-6 sm:px-8 sm:py-7">
          <h2 className="sr-only">Our team</h2>
          <div className="flex flex-wrap items-center gap-3 sm:gap-8">
            <p className="font-sans text-[20px] leading-snug font-semibold tracking-tight text-[#163a63] sm:text-[22px]">
              {leader.name}
            </p>
            {linkedin ? (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${leader.name} on LinkedIn`}
                className="shrink-0 text-[#163a63] transition-opacity hover:opacity-70"
              >
                <LinkedInIcon />
              </a>
            ) : null}
          </div>
          <p className="mt-1.5 text-[14px] leading-snug text-[#5c6b7a]">
            {leader.role}, Puntland Development &amp; Investment Bank
          </p>
          <p className="mt-4 text-[15px] leading-[1.7] text-[#1e3348] sm:text-[16px]">
            {bio}
          </p>
          <Link
            href="/team"
            className="mt-6 inline-flex bg-pdib-primary px-5 py-2 text-[14px] font-semibold tracking-tight text-white transition-colors duration-200 hover:bg-pdib-primary-hover"
          >
            Meet our leaders
          </Link>
        </div>
      </div>
    </section>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.2488 9.20478V20H3.60617V9.20478H7.2488ZM7.48761 5.86557C7.48761 6.90339 6.69795 7.73114 5.42748 7.73114H5.4243H5.40201C4.17931 7.73114 3.38965 6.92534 3.38965 5.86557C3.38965 4.8058 4.2016 4 5.44977 4C6.69795 4 7.46532 4.8058 7.48761 5.86557ZM13.1304 20.0004H9.48779C9.48779 20.0004 9.53555 10.2179 9.48779 9.20514H13.1304V10.7309C13.6161 9.99554 14.4829 8.95117 16.4132 8.95117C18.8109 8.95117 20.6099 10.4938 20.6099 13.8111V20.0004H16.9673V14.2249C16.9673 12.7732 16.4387 11.7824 15.1205 11.7824C14.1143 11.7824 13.5157 12.4503 13.2514 13.0962C13.1527 13.3251 13.1304 13.648 13.1304 13.971V20.0004Z"
      />
    </svg>
  );
}
