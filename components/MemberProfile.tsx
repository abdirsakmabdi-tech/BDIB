import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import PageBreadcrumb from "@/components/PageBreadcrumb";
import { allMembers, type Member } from "@/lib/team";

export default function MemberProfile({ member }: { member: Member }) {
  const bio = member.bio?.length ? member.bio : [member.detail];
  const linkedin = member.linkedin?.trim();
  const index = allMembers.findIndex((item) => item.slug === member.slug);
  const previous = index > 0 ? allMembers[index - 1] : null;
  const next =
    index >= 0 && index < allMembers.length - 1 ? allMembers[index + 1] : null;

  const intro = bio.slice(0, 2);
  const experience = bio.slice(2, 4);
  const leadership = bio.slice(4);

  return (
    <main className="min-h-svh bg-white text-[#1a1a1a]">
      <Header />
      <div className="pt-[76px] lg:pt-[84px]">
        <PageBreadcrumb current={member.name} variant="bar" />

        <section className="mx-auto grid max-w-[1100px] gap-10 px-6 py-12 sm:px-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start lg:gap-16 lg:py-16">
          <div>
            <div className="relative aspect-[3/4] overflow-hidden bg-[#e7eef3]">
              <Image
                src={member.src}
                alt={member.name}
                fill
                priority
                sizes="280px"
                className="object-cover object-[center_12%]"
              />
            </div>
            {linkedin ? (
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} on LinkedIn`}
                className="mt-4 inline-flex text-[#1a1a1a] transition-opacity hover:opacity-60"
              >
                <LinkedInIcon />
              </a>
            ) : null}
          </div>

          <div>
            <h1 className="font-sans text-[32px] leading-tight font-semibold tracking-tight sm:text-[40px]">
              {member.name}
            </h1>
            <p className="mt-2 text-[16px] leading-snug text-[#5c5c5c]">
              {member.role}, Puntland Development &amp; Investment Bank
            </p>

            <div className="mt-8 max-w-[40rem] space-y-5 text-[16px] leading-[1.7] text-[#333]">
              {intro.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>

            {experience.length > 0 ? (
              <BioSection title="Professional experience">
                {experience.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </BioSection>
            ) : null}

            {leadership.length > 0 ? (
              <BioSection title="Leadership">
                {leadership.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </BioSection>
            ) : null}

            {member.degrees.length > 0 ? (
              <BioSection title="Education">
                {member.degrees.map((degree) => (
                  <p key={degree}>{degree}</p>
                ))}
              </BioSection>
            ) : null}

            {previous || next ? (
              <div className="mt-12 flex items-center justify-end gap-3">
                  {previous ? (
                    <Link
                      href={`/team/${previous.slug}`}
                      aria-label={`Previous, ${previous.name}`}
                      className="grid size-9 place-items-center rounded-full border border-[#1a1a1a] text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-white"
                    >
                      <Arrow direction="prev" />
                    </Link>
                  ) : null}
                  {next ? (
                    <Link
                      href={`/team/${next.slug}`}
                      aria-label={`Next, ${next.name}`}
                      className="grid size-9 place-items-center rounded-full border border-[#1a1a1a] text-[#1a1a1a] transition-colors hover:bg-[#1a1a1a] hover:text-white"
                    >
                      <Arrow direction="next" />
                    </Link>
                  ) : null}
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}

function BioSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-12 max-w-[40rem]">
      <h2 className="font-sans text-[22px] font-semibold tracking-tight text-[#1a1a1a]">
        {title}
      </h2>
      <div className="mt-4 space-y-5 text-[16px] leading-[1.7] text-[#333]">
        {children}
      </div>
    </section>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5C4.98 4.88 3.88 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.48h4.52V24H.24V8.48zM8.34 8.48h4.33v2.12h.06c.6-1.14 2.08-2.34 4.28-2.34 4.58 0 5.42 3.01 5.42 6.93V24h-4.52v-7.7c0-1.84-.03-4.2-2.56-4.2-2.56 0-2.95 2-2.95 4.06V24H8.34V8.48z" />
    </svg>
  );
}

function Arrow({ direction }: { direction: "prev" | "next" }) {
  const isNext = direction === "next";
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={isNext ? "M9 6l6 6-6 6" : "M15 6l-6 6 6 6"}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
