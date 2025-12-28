import raw from "@/data/menu.json";
export type MenuItem = {
  id: string;
  title: string;
  desc?: string;
  price: number | string;
  badge?: "جدید" | "پرفروش" | "تند";
  image: string;
};

export type MenuCategory = {
  id: string;
  title: string;
  emoji?: string;
  items: MenuItem[];
};


type RawMenu = {
  categories: Array<{
    name: string;
    items: Array<{
      name: string;
      description?: string;
      price: number | string;
      image: string;
    }>;
  }>;
};

const rawMenu = raw as RawMenu;

const CATEGORY_META: Record<string, { id: string; emoji: string }> = {
  "پیتزا ايتاليايی": { id: "pizza-italian", emoji: "🍕" },
  "پیتزا آمريكايی": { id: "pizza-american", emoji: "🍕" },
  "میکس میل": { id: "mix-meal", emoji: "🍱" },
  "برگر": { id: "burgers", emoji: "🍔" },
  "ساندويچ": { id: "sandwiches", emoji: "🥪" },
  "استرامبولی": { id: "stromboli", emoji: "🌯" },
  "سوخاری": { id: "fried", emoji: "🍗" },
  "اکو كمبو": { id: "eco-combo", emoji: "🍱" },
};

function extractIdFromImageUrl(url?: string): string | null {
  if (!url) return null;
  // covers:
  // /Product/277937/...
  // /Product/Thumb3/277916/...
  // /Product/277975/54.jpg
  const m = url.match(/\/Product\/(?:Thumb\d+\/)?(\d+)(?:\/|$)/i);
  return m?.[1] ?? null;
}

function badgeFromTitle(title: string): MenuItem["badge"] | undefined {
  // You don’t have "جدید/پرفروش" in the JSON, so we only infer "تند" safely.
  return title.includes("تند") ? "تند" : undefined;
}

export const menu: MenuCategory[] = rawMenu.categories.map((cat, catIndex) => {
  const meta = CATEGORY_META[cat.name];

  return {
    id: meta?.id ?? `cat-${catIndex + 1}`,
    title: cat.name,
    emoji: meta?.emoji,
    items: (cat.items ?? []).map((it, itemIndex) => {
      const idFromImg = extractIdFromImageUrl(it.image);
      const id = idFromImg ? `p-${idFromImg}` : `p-${catIndex + 1}-${itemIndex + 1}`;

      const desc =
        typeof it.price === "string"
          ? `${it.description ? it.description + " — " : ""}قیمت: ${it.price}`
          : it.description;

      return {
        id,
        title: it.name,
        desc,
        price:it.price,
        badge: badgeFromTitle(it.name),
        image: it.image,
      };
    }),
  };
});
