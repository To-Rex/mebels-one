import { ProductGrid } from "@/components/sections/ProductGrid";
import { useI18n } from "@/lib/i18n";

export default function Products() {
  const { t } = useI18n();
  return (
    <div className="min-h-screen">
      <section className="container py-10 md:py-14">
        <h1 className="font-display text-4xl md:text-5xl">{t("products_title")}</h1>
        <p className="mt-2 text-foreground/70 max-w-2xl">{t("products_subtitle")}</p>
      </section>
      <ProductGrid />
    </div>
  );
}
