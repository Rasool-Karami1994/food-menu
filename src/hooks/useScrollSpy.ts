"use client";

import { useEffect } from "react";

export function useScrollSpy() {
  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("section[data-category]")
    );

    if (!sections.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        // Find the section closest to the top of viewport
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => {
            const aTop = a.boundingClientRect.top;
            const bTop = b.boundingClientRect.top;
            return Math.abs(aTop) - Math.abs(bTop);
          })[0];

        const id = (visible?.target as HTMLElement | undefined)?.dataset.category;
        if (!id) return;

        window.dispatchEvent(new CustomEvent("menu:activeCategory", { detail: { id } }));
      },
      {
        threshold: [0, 0.25, 0.5],
        rootMargin: "-10% 0px -60% 0px",
      }
    );

    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
}
