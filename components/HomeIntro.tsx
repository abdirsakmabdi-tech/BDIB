"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const ROWS = 8;
const BLOCKS = 7;

function Intro() {
  const [play, setPlay] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setGone(true);
      return;
    }

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const start = window.requestAnimationFrame(() => setPlay(true));
    const timer = window.setTimeout(() => {
      setGone(true);
      document.body.style.overflow = previous;
    }, 1600);

    return () => {
      window.cancelAnimationFrame(start);
      window.clearTimeout(timer);
      document.body.style.overflow = previous;
    };
  }, []);

  if (gone) return null;

  return (
    <div className="fixed inset-0 z-[80]" aria-hidden="true">
      <div className="absolute inset-0 flex flex-col">
        {Array.from({ length: ROWS }, (_, row) => (
          <div key={row} className="flex min-h-0 flex-1">
            {Array.from({ length: BLOCKS }, (_, block) => {
              const fromRight = row % 2 === 0;
              const step = fromRight ? BLOCKS - 1 - block : block;
              return (
                <span
                  key={block}
                  className={`intro-block h-full flex-1 bg-white ${play ? "intro-block-open" : ""}`}
                  style={{
                    transformOrigin: fromRight ? "left center" : "right center",
                    transitionDelay: `${0.08 + step * 0.06 + row * 0.015}s`,
                  }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HomeIntro() {
  const pathname = usePathname();
  return <Intro key={pathname} />;
}
