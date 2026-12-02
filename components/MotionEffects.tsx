"use client";

import { useEffect } from "react";

export default function MotionEffects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const nodes = document.querySelectorAll<HTMLElement>(
      "main section:not(:has([data-reveal])), main article:not(:has([data-reveal]))",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0, rootMargin: "0px 0px -40px 0px" },
    );

    nodes.forEach((node) => {
      const top = node.getBoundingClientRect().top;
      if (top < window.innerHeight * 0.9) {
        node.classList.add("is-in");
        return;
      }
      node.classList.add("reveal-ready");
      observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
