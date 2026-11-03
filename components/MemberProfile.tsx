import { ViewTransition } from "react";
import Link from "next/link";
import PageBreadcrumb from "@/components/PageBreadcrumb";
import type { Member } from "@/lib/team";

export default function MemberProfile({ member }: { member: Member }) {
  const bio = member.bio?.length ? member.bio : [member.detail];
  const linkedin = member.linkedin?.trim();

  return (
    <main className="flex min-h-screen flex-col bg-[#f3efe8] text-[#16280d] md:h-screen md:flex-row md:overflow-hidden">
      <div className="relative h-[46vh] shrink-0 md:h-full md:w-[44%]">
        <ViewTransition name={`member-photo-${member.slug}`} share="member-morph" default="none">
          <img
            src={member.src}
            alt={member.name}
            className="h-full w-full object-cover object-top"
          />
        </ViewTransition>
        <PageBreadcrumb
          current={member.name}
          className="absolute top-8 left-5 z-10 [text-shadow:0_1px_10px_rgba(0,0,0,0.55)] sm:top-10 sm:left-6"
        />
      </div>

      <ViewTransition enter="profile-panel" exit="profile-panel" default="none">
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-8 py-8 sm:px-12 lg:px-8 lg:py-12">
          <div className="flex items-start justify-between gap-6">
            <p className="text-nav tracking-[0.16em] uppercase">{member.role}</p>
            <Link
              href="/team"
              className="shrink-0 text-nav tracking-[0.16em] uppercase"
            >
              Return [ X ]
            </Link>
          </div>

          <h1 className="mt-10 max-w-[18ch] text-[clamp(22px,2.4vw,34px)] leading-[1.15] font-semibold tracking-tight lg:mt-14">
            {member.name}
          </h1>
          <p className="mt-2 text-[14px] leading-snug text-[#16280d]/75 sm:text-[15px]">
            {member.role} | Puntland Development &amp; Investment Bank (PDIB)
          </p>

          {(member.phone || member.email || linkedin) && (
            <div className="mt-8 space-y-0.5 text-body">
              {member.phone ? (
                <p>
                  PHONE :{" "}
                  <a
                    href={`tel:${member.phone.replace(/\s/g, "")}`}
                    className="underline"
                  >
                    {member.phone}
                  </a>
                </p>
              ) : null}
              {member.fax ? <p>FAX : {member.fax}</p> : null}
              {member.email ? (
                <p>
                  <a href={`mailto:${member.email}`} className="underline">
                    {member.email}
                  </a>
                </p>
              ) : null}
              {linkedin ? (
                <p>
                  LINKEDIN :{" "}
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline"
                  >
                    View profile
                  </a>
                </p>
              ) : null}
            </div>
          )}

          <div className="mt-8 max-w-2xl space-y-4 text-[14px] leading-[1.65] text-[#16280d]/90 sm:text-[15px]">
            {bio.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>

          {member.languages ? (
            <p className="mt-6 text-caption tracking-[0.06em] uppercase">
              Languages : {member.languages}
            </p>
          ) : null}

          {member.degrees.length > 0 ? (
            <div className="mt-auto pt-12">
              <div className="border-t border-[#1a1a1a] pt-5">
                <h2 className="text-nav tracking-[0.16em] uppercase">Degrees</h2>
                <ul className="mt-4 space-y-1 text-body">
                  {member.degrees.map((degree) => (
                    <li key={degree}>{degree}</li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}
        </div>
      </ViewTransition>
    </main>
  );
}
