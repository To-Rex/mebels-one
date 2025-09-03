import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

type Promo = {
  id: string;
  title: string;
  desc: string;
  discount: number;
  until: string; // ISO date
  image: string;
};

const promos: Promo[] = [
  {
    id: "p1",
    title: "Divan to'plamiga chegirma",
    desc: "Premium divanlar to'plamiga maxsus narxlar.",
    discount: 25,
    until: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7).toISOString(),
    image: "https://images.unsplash.com/photo-1484100356142-db6ab6244067?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "p2",
    title: "Yotoq mebellarida aksiya",
    desc: "Yangi mavsum uchun yotoq mebellariga chegirmalar.",
    discount: 18,
    until: new Date(Date.now() + 1000 * 60 * 60 * 24 * 10).toISOString(),
    image: "https://images.unsplash.com/photo-1551292831-023188e78222?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: "p3",
    title: "Stol va stullarda paket narx",
    desc: "Ofis va uy uchun mos to'plamlar.",
    discount: 30,
    until: new Date(Date.now() + 1000 * 60 * 60 * 24 * 3).toISOString(),
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1600&auto=format&fit=crop",
  },
];

function useCountdown(target: string) {
  const [left, setLeft] = useState<{d:number;h:number;m:number;s:number}>({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const end = new Date(target).getTime();
    const tick = () => {
      const now = Date.now();
      const diff = Math.max(0, end - now);
      const d = Math.floor(diff / (1000 * 60 * 60 * 24));
      const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const m = Math.floor((diff / (1000 * 60)) % 60);
      const s = Math.floor((diff / 1000) % 60);
      setLeft({ d, h, m, s });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return left;
}

export default function Promotions() {
  const { t } = useI18n();
  return (
    <div className="container py-10 md:py-14">
      <h1 className="font-display text-4xl md:text-5xl">{t("promotions_title")}</h1>
      <p className="mt-2 text-foreground/70 max-w-2xl">{t("promotions_subtitle")}</p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {promos.map((p, i) => {
          const left = useCountdown(p.until);
          return (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.45, delay: Math.min(i * 0.05, 0.2) }}
              className="group overflow-hidden rounded-2xl border bg-card shadow-sm hover:shadow-lg transition-shadow"
            >
              <div className="relative">
                <img src={p.image} alt={p.title} loading="lazy" className="h-52 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute left-4 top-4 rounded-full bg-gold text-background px-3 py-1 text-sm font-semibold">-{p.discount}%</div>
              </div>
              <div className="p-4">
                <h3 className="font-medium text-lg">{p.title}</h3>
                <p className="mt-1 text-sm text-foreground/70">{p.desc}</p>
                <div className="mt-4 flex items-center gap-3 text-xs">
                  <span className="text-foreground/60">{t("ends_in")}:</span>
                  <div className="inline-flex items-center gap-2">
                    <span className="rounded-md border px-2 py-1">{left.d}d</span>
                    <span className="rounded-md border px-2 py-1">{left.h}h</span>
                    <span className="rounded-md border px-2 py-1">{left.m}m</span>
                    <span className="rounded-md border px-2 py-1">{left.s}s</span>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
