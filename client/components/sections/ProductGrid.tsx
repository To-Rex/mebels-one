import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { Slider } from "@/components/ui/slider";
import { useCart } from "@/lib/cart";
import { motion } from "framer-motion";

export type Product = {
  id: string;
  title: string;
  price: number;
  color: string;
  category: "divan" | "stol" | "stul" | "yotoq" | "oshxona";
  image: string;
};

const allProducts: Product[] = [
  {
    id: "1",
    title: "Velvet Divan",
    price: 4500000,
    color: "beige",
    category: "divan",
    image:
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "2",
    title: "Minimal Stol",
    price: 1200000,
    color: "oak",
    category: "stol",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "3",
    title: "Skand Stul",
    price: 650000,
    color: "black",
    category: "stul",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "4",
    title: "Yotoq To'plami",
    price: 6200000,
    color: "white",
    category: "yotoq",
    image:
      "https://images.unsplash.com/photo-1505691723518-36a5ac3b2d95?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "5",
    title: "Oshxona Garnituri",
    price: 9800000,
    color: "green",
    category: "oshxona",
    image:
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "6",
    title: "Loyiha Stol",
    price: 2400000,
    color: "walnut",
    category: "stol",
    image:
      "https://images.unsplash.com/photo-1616627971749-035ec1d13f5f?q=80&w=1600&auto=format&fit=crop",
  },
];

const categories = [
  { label: "Barchasi", value: "all" },
  { label: "Divan", value: "divan" },
  { label: "Stol", value: "stol" },
  { label: "Stul", value: "stul" },
  { label: "Yotoq", value: "yotoq" },
  { label: "Oshxona", value: "oshxona" },
] as const;

const colors = [
  { name: "white", class: "bg-white" },
  { name: "beige", class: "bg-pastel-beige" },
  { name: "oak", class: "bg-[#B68D40]" },
  { name: "walnut", class: "bg-[#7A5932]" },
  { name: "black", class: "bg-black" },
  { name: "green", class: "bg-pastel-green" },
];

export function ProductGrid() {
  const { t } = useI18n();
  const { add } = useCart();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<(typeof categories)[number]["value"]>("all");
  const [activeColor, setActiveColor] = useState<string | null>(null);
  const [price, setPrice] = useState<number[]>([0, 10000000]);
  const [sort, setSort] = useState("new");

  const filtered = useMemo(() => {
    let data = allProducts.slice();
    if (search.trim()) {
      data = data.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));
    }
    if (category !== "all") data = data.filter((p) => p.category === category);
    if (activeColor) data = data.filter((p) => p.color === activeColor);
    data = data.filter((p) => p.price >= price[0] && p.price <= price[1]);
    if (sort === "price_low") data.sort((a, b) => a.price - b.price);
    if (sort === "price_high") data.sort((a, b) => b.price - a.price);
    return data;
  }, [search, category, activeColor, price, sort]);

  return (
    <section id="catalog" className="container py-16">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-3xl md:text-4xl">{t("products_title")}</h2>
          <p className="text-foreground/70 text-sm md:text-base mt-1">{t("filters_title")}</p>
        </div>
        <div className="flex gap-3">
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-md border bg-background/80 px-3 py-2 text-sm hover:border-gold focus:outline-none focus:ring-2 focus:ring-gold"
          >
            <option value="new">{t("sort_new")}</option>
            <option value="price_low">{t("sort_price_low")}</option>
            <option value="price_high">{t("sort_price_high")}</option>
          </select>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        <div className="md:col-span-1 space-y-4">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            type="text"
            placeholder={t("search_placeholder")}
            className="w-full rounded-md border bg-background/60 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gold"
          />

          <div>
            <label className="text-sm font-medium">{t("category")}</label>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {categories.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setCategory(c.value)}
                  className={`rounded-md border px-3 py-2 text-sm transition-colors ${
                    category === c.value ? "border-gold text-gold" : "hover:border-gold/60"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">{t("color")}</label>
            <div className="mt-2 flex flex-wrap gap-2">
              {colors.map((c) => (
                <button
                  key={c.name}
                  title={c.name}
                  onClick={() => setActiveColor(activeColor === c.name ? null : c.name)}
                  className={`h-8 w-8 rounded-full border outline-none transition-all ${c.class} ${
                    activeColor === c.name ? "ring-2 ring-gold scale-110" : "hover:scale-105"
                  }`}
                />
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium">{t("price")}</label>
            <div className="mt-3">
              <Slider
                defaultValue={[0, 10000000]}
                value={price}
                onValueChange={(v) => setPrice(v as number[])}
                max={10000000}
                step={50000}
              />
              <div className="mt-2 text-xs text-foreground/70">
                {price[0].toLocaleString()} so'm – {price[1].toLocaleString()} so'm
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, idx) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
              className="group rounded-2xl overflow-hidden bg-card border shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="relative overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="p-4">
                <h3 className="font-medium">{p.title}</h3>
                <p className="mt-1 text-gold font-semibold">{p.price.toLocaleString()} so'm</p>
                <button
                  onClick={() => add({ id: p.id, title: p.title, price: p.price, image: p.image })}
                  className="mt-4 inline-flex w-full items-center justify-center rounded-md bg-foreground text-background px-4 py-2 text-sm font-medium hover:bg-foreground/90 active:scale-[0.99] transition"
                >
                  {t("add_to_cart")}
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
