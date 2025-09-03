import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useI18n } from "@/lib/i18n";
import { Link } from "react-router-dom";

export function Hero() {
  const ref = useRef<HTMLDivElement | null>(null);
  const { t } = useI18n();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0vh", "-20vh"]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.6]);

  return (
    <section ref={ref} className="relative min-h-[80vh] grid place-items-center overflow-hidden">
      <motion.div
        style={{ y, opacity }}
        className="absolute inset-0 -z-10"
        aria-hidden
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=1920&auto=format&fit=crop)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/40 to-transparent" />
      </motion.div>

      <div className="container py-28 text-center">
        <motion.h1
          className="font-display text-4xl md:text-6xl lg:text-7xl leading-tight"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {t("hero_title")}
        </motion.h1>
        <motion.p
          className="mx-auto mt-4 max-w-2xl text-base md:text-lg text-foreground/80"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
        >
          {t("hero_subtitle")}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="mt-8"
        >
          <Link
            to="#catalog"
            className="inline-flex items-center justify-center rounded-full bg-gold text-background px-8 py-3 text-sm md:text-base font-medium shadow-lg shadow-gold/20 hover:bg-gold/90 transition-colors"
          >
            {t("hero_cta")}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
