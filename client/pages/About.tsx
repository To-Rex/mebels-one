import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

export default function About() {
  const { t } = useI18n();
  return (
    <div className="min-h-screen">
      <section className="container py-10 md:py-14">
        <h1 className="font-display text-4xl md:text-5xl">{t("about_title")}</h1>
        <p className="mt-2 text-foreground/70 max-w-3xl">{t("about_subtitle")}</p>
      </section>

      <section className="container grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl mb-4">{t("history_title")}</h2>
          <ol className="relative border-s ps-6">
            <li className="mb-6">
              <div className="absolute -start-3 mt-1 h-2 w-2 rounded-full bg-gold"></div>
              <p className="font-medium">2010</p>
              <p className="text-foreground/70">{t("about_history_1")}</p>
            </li>
            <li className="mb-6">
              <div className="absolute -start-3 mt-1 h-2 w-2 rounded-full bg-gold"></div>
              <p className="font-medium">2016</p>
              <p className="text-foreground/70">{t("about_history_2")}</p>
            </li>
            <li className="mb-6">
              <div className="absolute -start-3 mt-1 h-2 w-2 rounded-full bg-gold"></div>
              <p className="font-medium">2022</p>
              <p className="text-foreground/70">{t("about_history_3")}</p>
            </li>
          </ol>
        </div>
        <motion.img
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop"
          alt="Factory"
          className="rounded-2xl border shadow-sm"
        />
      </section>

      <section className="container mt-14">
        <h2 className="font-display text-2xl mb-6">{t("process_title")}</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[1,2,3].map((i) => (
            <motion.div key={i} initial={{opacity:0, y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true, amount:0.4}} className="rounded-2xl border bg-card p-6 shadow-sm">
              <img className="h-44 w-full rounded-lg object-cover" loading="lazy" src={[
                "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?q=80&w=1200&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1487956382158-bb926046304a?q=80&w=1200&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=1200&auto=format&fit=crop",
              ][i-1]} alt="process" />
              <h3 className="mt-4 font-medium">{t(`process_${i}_title` as any)}</h3>
              <p className="mt-1 text-sm text-foreground/70">{t(`process_${i}_desc` as any)}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="container mt-14 mb-16">
        <h2 className="font-display text-2xl mb-6">{t("certificates_title")}</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[1,2,3,4].map((i)=> (
            <img key={i} className="rounded-xl border shadow-sm" src={`https://dummyimage.com/600x800/efe7dd/343434&text=Certificate+${i}`} alt={`certificate ${i}`} />
          ))}
        </div>
      </section>
    </div>
  );
}
