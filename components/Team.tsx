import Image from "next/image";
import Link from "next/link";
import { boardMembers, executiveMembers, type Member } from "@/lib/team";

export default function Team() {
  return (
    <section
      id="our-team"
      className="scroll-mt-28 bg-[#2a6f94] px-8 py-14 sm:px-14 sm:py-16 lg:px-24 lg:py-20"
    >
      <div className="max-w-3xl">
        <h2 className="font-sans text-[22px] leading-[1.15] font-bold tracking-tight text-white">
          Our team
        </h2>
      </div>

      <TeamGroup
        title="The Board"
        description="A fully constituted, broad-based and independent Board of Directors that sets strategic direction and oversees Management."
        members={boardMembers}
        className="mt-12 sm:mt-14"
      />

      <TeamGroup
        title="Executive management"
        description="Day-to-day leadership delivering PDIB’s financing mandate and long-term direction."
        members={executiveMembers}
        className="mt-14 sm:mt-16"
      />

      <div className="mt-10 sm:mt-12">
        <Link
          href="/team"
          className="inline-flex text-[14px] font-medium text-white underline-offset-4 transition-opacity hover:underline"
        >
          View full team
        </Link>
      </div>
    </section>
  );
}

function TeamGroup({
  title,
  description,
  members,
  className = "",
}: {
  title: string;
  description: string;
  members: Member[];
  className?: string;
}) {
  return (
    <div className={className || "mt-12 sm:mt-14"}>
      <h3 className="font-sans text-[22px] leading-[1.15] font-bold tracking-tight text-white">
        {title}
      </h3>
      <p className="mt-2 max-w-2xl text-[14px] leading-snug text-white/90">
        {description}
      </p>

      <ul className="mt-8 grid list-none grid-cols-1 gap-5 p-0 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
        {members.map((member) => (
          <li key={member.slug} className="min-w-0">
            <MemberCard member={member} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function MemberCard({ member }: { member: Member }) {
  const showPhoto = Boolean(member.photoReady && member.src);

  if (!showPhoto) {
    return (
      <div className="relative flex aspect-[3/4] min-h-[320px] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#e8eef2] shadow-[0_2px_12px_rgba(15,23,42,0.08)] sm:min-h-[360px]">
        <PersonIcon />
        <div className="absolute inset-0 flex items-center justify-center bg-[#e8eef2]/95 opacity-0 transition-opacity duration-200 hover:opacity-100">
          <span className="text-[14px] font-semibold tracking-[0.08em] text-[#2a6f94] uppercase">
            Coming soon
          </span>
        </div>
      </div>
    );
  }

  const linkedin = member.linkedin?.trim();

  return (
    <article className="group relative flex flex-col">
      <div className="relative flex aspect-[3/4] min-h-[320px] w-full items-center justify-center overflow-hidden rounded-2xl bg-[#e8eef2] shadow-[0_2px_12px_rgba(15,23,42,0.08)] sm:min-h-[360px]">
        <Image
          src={member.src}
          alt={member.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-[center_18%] transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-3">
        <p className="font-sans text-[15px] leading-snug font-semibold tracking-tight text-white">
          {member.name}
        </p>
        <p className="mt-0.5 text-[13px] leading-snug text-white/80">
          {member.role} | Puntland Development &amp; Investment Bank (PDIB)
        </p>
        <div className="mt-3 flex items-center gap-2.5">
          {linkedin ? (
            <a
              href={linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${member.name} on LinkedIn`}
              className="grid size-9 place-items-center rounded-full bg-white text-black transition-opacity hover:opacity-85"
            >
              <LinkedInIcon />
            </a>
          ) : (
            <span
              aria-label="LinkedIn link coming soon"
              title="LinkedIn link coming soon"
              className="grid size-9 place-items-center rounded-full bg-white text-black"
            >
              <LinkedInIcon />
            </span>
          )}
          <Link
            href={`/team/${member.slug}`}
            aria-label={`Read ${member.name} biography`}
            className="grid size-9 place-items-center rounded-full bg-white text-black transition-opacity hover:opacity-85"
          >
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </article>
  );
}

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V23h-4V8.5zM8.5 8.5h3.84v1.98h.05c.53-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.67 4.8 6.14V23h-4v-6.57c0-1.57-.03-3.59-2.19-3.59-2.19 0-2.53 1.71-2.53 3.48V23h-4V8.5z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-16 text-[#2a6f94]/55 sm:size-20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.35"
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="3.4" />
      <path
        d="M5.2 19.2c1.7-3.2 4-4.8 6.8-4.8s5.1 1.6 6.8 4.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
