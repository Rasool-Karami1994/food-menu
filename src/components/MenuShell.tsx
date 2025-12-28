import MenuSections from "./MenuSections";
import MenuClientIslands from "./MenuClientIslands";
import { MenuCategory } from "@/app/data/menu";
import Image from "next/image";

export default function MenuShell({ menu }: { menu: MenuCategory[] }) {
  return (
    <div className="min-h-screen bg-linear-to-b from-zinc-950 via-zinc-950 to-zinc-900 text-zinc-50">
      <header id="menu-header" className="sticky top-0 z-40 border-b border-white/10 bg-zinc-950/70 backdrop-blur">
        <div className="mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center justify-between w-full">
              <h1 className="text-xl font-bold tracking-tight mb-4">منوی دیجیتال سوخاری کیلویی</h1>
              <Image src={"/images/logo.webp"} alt="logo-header" width={50} height={50}/>
            </div>
          </div>

          {/* Client tabs */}
          <MenuClientIslands
            mode="tabs"
            categories={menu.map(({ id, title, emoji }) => ({
              id,
              title,
              emoji,
            }))}
          />
        </div>
      </header>

      {/* Content (server rendered) */}
      <main className="mx-auto px-4 py-8">
        <MenuSections menu={menu} />

        {/* Client: spy + scrollTop */}
        <MenuClientIslands mode="helpers" />

        <footer className="flex flex-col justify-center items-center gap-4 mt-12 border-t border-white/10 pt-6 text-center text-xs text-zinc-300">
          به تمامی مبالغ فوق 10 درصد مالیات بر ارزش افزوده اضافه خواهد شد
          <Image src={"/images/logo.webp"} alt="logo-footer" width={150} height={150}/>
        </footer>
      </main>
    </div>
  );
}
