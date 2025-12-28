"use client";

import { useScrollTopButton } from "@/hooks/useScrollTopButton";

export default function ScrollToTop() {
  const { show, scrollToTop } = useScrollTopButton(500);

  return (
    <button
      onClick={scrollToTop}
      aria-label="رفتن به بالا"
      className={[
        "fixed bottom-4 right-4 z-100 rounded-full p-3 shadow-lg transition",
        "bg-emerald-500 text-zinc-100 hover:bg-emerald-400 ring-1 ring-emerald-300/40",
        show ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 translate-y-2",
      ].join(" ")}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path
          d="M12 5l-7 7m7-7l7 7M12 5v14"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
