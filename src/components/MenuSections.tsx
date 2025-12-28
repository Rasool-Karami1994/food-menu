import { MenuCategory } from "@/app/data/menu";
import Image from "next/image";

function formatToman(n: number) {
  return n.toLocaleString("fa-IR");
}

export default function MenuSections({ menu }: { menu: MenuCategory[] }) {
  return (
    <div className="grid gap-16">
      {menu.map((cat) => (
        <section
          key={cat.id}
          id={`section-${cat.id}`}
          data-category={cat.id}
          className="scroll-mt-32"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold">
                <span className="ml-2">{cat.emoji}</span>
                {cat.title}
              </h2>
            </div>
            <div className="text-xs text-zinc-400">قیمت‌ها به تومان</div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {cat.items.map((item) => (
              
              <div
                key={item.id}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-sm transition hover:bg-white/10"
              >
                <div className="relative aspect-16/10 w-full">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="
    (max-width: 640px) 100vw,
    (max-width: 1024px) 50vw,
    480px
  "
                    className="object-cover"
                    loading="lazy"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-zinc-950/60 via-transparent to-transparent" />
                </div>

                <div className="p-4">
                  <div className="flex flex-col items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold">{item.title}</h3>
                        {item.badge && (
                          <span className="rounded-full border border-white/10 bg-white/10 px-2 py-0.5 text-xs text-zinc-100">
                            {item.badge}
                          </span>
                        )}
                      </div>

                      {item.desc ? (
                        <p className="mt-2 text-sm text-zinc-300">
                          {item.desc}
                        </p>
                      ) : null}
                    </div>

                    <div className="shrink-0 text-left w-full">
                      <div className="inline-flex items-center rounded-2xl bg-emerald-500/15 px-3 py-2 ring-1 ring-emerald-400/30 justify-start">
                       <div className="text-lg font-bold tabular-nums text-zinc-100">
                         {typeof item.price === "number" ? formatToman(item.price) : item.price}
                       </div>

                       {typeof item.price === "number" && (
                         <div className="mr-2 text-xs text-zinc-100/80">تومان</div>
                       )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
