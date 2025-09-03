import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t mt-20">
      <div className="container py-10 grid gap-6 md:grid-cols-3">
        <div>
          <div className="inline-flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-gold ring-2 ring-gold-soft grid place-items-center text-background font-semibold">L</div>
            <span className="font-display text-xl">{t("brand")}</span>
          </div>
          <p className="mt-3 text-sm text-foreground/70 max-w-sm">
            © {new Date().getFullYear()} {t("brand")}. All rights reserved.
          </p>
        </div>
        <div className="text-sm text-foreground/70">
          <p>+998 (90) 123-45-67</p>
          <p>info@luxmebel.uz</p>
          <p>Telegram: @luxmebel</p>
        </div>
        <div className="text-sm text-foreground/70">
          <p>Mirzo Ulug'bek tumani, Toshkent</p>
          <p>DU-1 sanoat zonasi</p>
        </div>
      </div>
    </footer>
  );
}
