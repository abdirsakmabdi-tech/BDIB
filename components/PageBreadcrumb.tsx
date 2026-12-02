import Link from "next/link";

type PageBreadcrumbProps = {
  current: string;
  className?: string;
  /** Light text for dark hero overlays */
  tone?: "light" | "dark";
  /** Full-width bar on its own line, under the header */
  variant?: "inline" | "bar";
};

export default function PageBreadcrumb({
  current,
  className = "",
  tone = "light",
  variant = "inline",
}: PageBreadcrumbProps) {
  if (variant === "bar") {
    return (
      <nav
        aria-label="Breadcrumb"
        className={`border-y border-black/10 bg-white text-black ${className}`}
      >
        <div className="flex flex-wrap items-center gap-1.5 px-5 py-2 text-[8px] font-medium tracking-tight sm:gap-2.5 sm:px-14 sm:py-3.5 sm:text-[15px] lg:px-24">
          <Link
            href="/"
            className="text-black underline-offset-2 transition-opacity hover:underline hover:opacity-70"
          >
            Home
          </Link>
          <span aria-hidden="true" className="text-black/45">
            →
          </span>
          <span className="text-black">{current}</span>
        </div>
      </nav>
    );
  }

  const homeClass =
    tone === "light"
      ? "text-white/85 transition-colors hover:text-white"
      : "text-[#036522] transition-opacity hover:opacity-70";
  const sepClass = tone === "light" ? "text-white/55" : "text-[#036522]/55";
  const currentClass = tone === "light" ? "text-white" : "text-pdib-title";

  return (
    <nav
      aria-label="Breadcrumb"
      className={`pointer-events-auto relative z-20 flex flex-wrap items-center gap-1.5 text-[8px] font-medium tracking-tight sm:gap-2.5 sm:text-[15px] ${className}`}
    >
      <Link
        href="/"
        className={`relative z-20 cursor-pointer underline-offset-2 hover:underline ${homeClass}`}
      >
        Home
      </Link>
      <span aria-hidden="true" className={sepClass}>
        /
      </span>
      <span className={currentClass}>{current}</span>
    </nav>
  );
}
