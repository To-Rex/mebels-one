import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useTheme } from "next-themes";
import { ShoppingCart, Sun, Moon } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/", key: "nav_home" },
  { to: "/products", key: "nav_products" },
  { to: "/promotions", key: "nav_promotions" },
  { to: "/about", key: "nav_about" },
  { to: "/blog", key: "nav_blog" },
  { to: "/contact", key: "nav_contact" },
];

export function Navbar() {
  const { theme, setTheme } = useTheme();
  const { t, locale, setLocale } = useI18n();
  const { items, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all",
        scrolled ? "backdrop-blur bg-background/70 dark:bg-background/40 border-b" : "bg-transparent"
      )}
    >
      <nav className="container flex items-center justify-between py-4 md:py-5 transition-all">
        <Link to="/" className="group inline-flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-gold/90 ring-2 ring-gold-soft grid place-items-center text-background font-semibold">L</div>
          <span className="font-display text-xl md:text-2xl tracking-tight">{t("brand")}</span>
        </Link>

        <ul className="hidden md:flex items-center gap-6">
          {navItems.map((n) => (
            <li key={n.key}>
              <NavLink
                to={n.to}
                className={({ isActive }) =>
                  cn(
                    "text-sm font-medium transition-colors hover:text-gold",
                    isActive ? "text-gold" : "text-foreground/80",
                  )
                }
              >
                {t(n.key as any)}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2 md:gap-3">
          <select
            aria-label="Language"
            value={locale}
            onChange={(e) => setLocale(e.target.value as any)}
            className="hidden sm:block rounded-md border bg-background/80 px-2 py-1 text-sm hover:border-gold focus:outline-none focus:ring-2 focus:ring-gold"
          >
            <option value="uz">UZ</option>
            <option value="en">EN</option>
            <option value="ru">RU</option>
          </select>

          <button
            aria-label="Toggle theme"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border bg-background/70 backdrop-blur hover:border-gold transition-colors"
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </button>

          <button
            onClick={() => setOpen(true)}
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border bg-background/70 backdrop-blur hover:border-gold transition-colors"
            aria-label="Cart"
          >
            <ShoppingCart className="h-5 w-5" />
            {items.length > 0 && (
              <span className="absolute -top-1.5 -right-1.5 h-5 min-w-5 rounded-full bg-gold text-background text-xs grid place-items-center px-1">
                {items.length}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
}
