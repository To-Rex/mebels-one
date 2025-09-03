import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

export function CartDrawer() {
  const { items, remove, total, clear, open, setOpen } = useCart();
  const { t } = useI18n();

  return (
    <div aria-hidden={!open} className={cn("fixed inset-0 z-[60]", open ? "pointer-events-auto" : "pointer-events-none")}> 
      <div
        onClick={() => setOpen(false)}
        className={cn(
          "absolute inset-0 bg-black/40 transition-opacity",
          open ? "opacity-100" : "opacity-0",
        )}
      />
      <aside
        className={cn(
          "absolute right-0 top-0 h-full w-[88%] sm:w-[420px] bg-background border-l shadow-xl transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full",
        )}
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-display text-lg">Savatcha</h3>
          <button onClick={() => setOpen(false)} aria-label="Close" className="rounded-full p-2 hover:bg-accent">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex h-[calc(100%-160px)] flex-col overflow-y-auto">
          {items.length === 0 ? (
            <div className="grid place-items-center h-full text-foreground/60 text-sm">{t("empty_cart")}</div>
          ) : (
            <ul className="divide-y">
              {items.map((i) => (
                <li key={i.id} className="flex gap-3 p-4">
                  <img
                    src={i.image}
                    alt={i.title}
                    loading="lazy"
                    className="h-20 w-24 rounded-md object-cover shadow-sm"
                  />
                  <div className="flex-1">
                    <p className="font-medium">{i.title}</p>
                    <p className="text-sm text-foreground/70">{i.qty} × {i.price.toLocaleString()} so'm</p>
                  </div>
                  <button onClick={() => remove(i.id)} className="text-sm text-foreground/70 hover:text-destructive">O'chirish</button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="border-t p-4 space-y-3">
          <div className="flex items-center justify-between font-medium">
            <span>Jami</span>
            <span>{total.toLocaleString()} so'm</span>
          </div>
          <div className="flex gap-3">
            <a href="/checkout" onClick={() => setOpen(false)} className="flex-1 inline-flex items-center justify-center rounded-md bg-gold text-background py-2 font-medium hover:bg-gold/90 transition-colors">{t("checkout")}</a>
            <button onClick={clear} className="rounded-md border px-3 py-2 text-sm hover:border-destructive hover:text-destructive transition-colors">Tozalash</button>
          </div>
          <div className="text-xs text-foreground/60">Click, Payme, Visa/Mastercard to'lovlari qo'llab-quvvatlanadi.</div>
        </div>
      </aside>
    </div>
  );
}
