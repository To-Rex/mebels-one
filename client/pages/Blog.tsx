import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

const posts = [
  {
    id: "b1",
    title: "2025 yil mebel trendalari",
    summary: "Minimalizm, tabiiy materiallar va iliq ranglar.",
    image: "https://images.unsplash.com/photo-1521783988139-893ceceae42c?q=80&w=1600&auto=format&fit=crop",
    date: "2025-02-10",
    tag: "Trend",
  },
  {
    id: "b2",
    title: "Kichik xonalar uchun 5 maslahat",
    summary: "Foydali joylashuv va vizual kengaytirish usullari.",
    image: "https://images.unsplash.com/photo-1493666438817-866a91353ca9?q=80&w=1600&auto=format&fit=crop",
    date: "2025-01-15",
    tag: "Maslahat",
  },
  {
    id: "b3",
    title: "To'qimachilikda yangi kolleksiya",
    summary: "Pastel ranglardagi yuqori sifatli matolar.",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1600&auto=format&fit=crop",
    date: "2024-12-20",
    tag: "Yangilik",
  },
];

export default function Blog() {
  const { t } = useI18n();
  return (
    <div className="container py-10 md:py-14">
      <h1 className="font-display text-4xl md:text-5xl">{t("blog_title")}</h1>
      <p className="mt-2 text-foreground/70 max-w-2xl">{t("blog_subtitle")}</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((p, i) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.25) }}
            className="overflow-hidden rounded-2xl border bg-card shadow-sm hover:shadow-lg transition-shadow"
          >
            <img src={p.image} alt={p.title} loading="lazy" className="h-52 w-full object-cover" />
            <div className="p-4">
              <span className="text-xs text-gold font-semibold">{p.tag}</span>
              <h3 className="mt-1 text-lg font-medium">{p.title}</h3>
              <p className="mt-1 text-sm text-foreground/70">{p.summary}</p>
              <a href="#" className="mt-3 inline-flex text-sm text-foreground/80 hover:text-gold">{t("read_more")}</a>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
