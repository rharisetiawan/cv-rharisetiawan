"use client";

import { useEffect } from "react";

/**
 * Mounts a single IntersectionObserver that promotes any `.reveal` element to
 * `.reveal.is-visible` once it enters the viewport, then unobserves it. Pair
 * with the `.reveal` (and optional `.reveal-delay-*`) classes in globals.css.
 */
export function ScrollReveal() {
  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const targets = document.querySelectorAll<HTMLElement>(".reveal");

    if (reduce) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.05 },
    );

    targets.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return null;
}
