"use client";

import { useEffect, useState, useTransition } from "react";

type Cat = { id: string; title: string; emoji?: string };

export default function MenuTabs({ categories }: { categories: Cat[] }) {
  const [activeId, setActiveId] = useState(categories[0]?.id ?? "");
  const [, startTransition] = useTransition();

  useEffect(() => {
    const onActive = (e: Event) => {
      const ce = e as CustomEvent<{ id: string }>;
      if (!ce.detail?.id) return;
      startTransition(() => setActiveId(ce.detail.id));
    };

    window.addEventListener("menu:activeCategory", onActive as EventListener);
    return () =>
      window.removeEventListener(
        "menu:activeCategory",
        onActive as EventListener
      );
  }, []);

  function scrollToCategory(id: string) {
    const el = document.getElementById(`section-${id}`);
    if (!el) return;

    const header = document.getElementById("menu-header");
    const headerH = header?.getBoundingClientRect().height ?? 0;
    const OFFSET = headerH + 10;

    const top = el.getBoundingClientRect().top + window.scrollY - OFFSET;

    startTransition(() => setActiveId(id));
    window.scrollTo({ top, behavior: "smooth" });
  }

  return (
    <div className="mt-4 flex gap-2 overflow-x-auto pb-1 [-webkit-overflow-scrolling:touch]">
      {categories.map((cat) => {
        const active = cat.id === activeId;
        return (
          <button
            key={cat.id}
            onClick={() => scrollToCategory(cat.id)}
            className={[
              "shrink-0 rounded-full px-4 py-2 text-sm transition",
              "border border-white/20 text-white bg-white/5 hover:bg-white/10",
              active
                ? "  border-b-2 border-b-emerald-400"
                : "",
            ].join(" ")}
          >
            <div className={["flex items-center gap-1 pb-1 "].join(" ")}>
              <span>{cat.emoji}</span>
              <span>{cat.title}</span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
