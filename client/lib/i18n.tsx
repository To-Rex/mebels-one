import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type Locale = "uz" | "en" | "ru";

type Dictionary = Record<string, Record<Locale, string>>;

const dictionary: Dictionary = {
  brand: { uz: "LuxMebel", en: "LuxMebel", ru: "LuxMebel" },
  nav_home: { uz: "Bosh sahifa", en: "Home", ru: "Главная" },
  nav_products: { uz: "Mahsulotlar", en: "Products", ru: "Товары" },
  nav_promotions: { uz: "Aksiyalar", en: "Promotions", ru: "Акции" },
  nav_about: { uz: "Kompaniya haqida", en: "About", ru: "О компании" },
  nav_blog: { uz: "Blog", en: "Blog", ru: "Блог" },
  nav_contact: { uz: "Bog'lanish", en: "Contact", ru: "Контакты" },
  nav_checkout: { uz: "Buyurtma", en: "Checkout", ru: "Оформление" },

  hero_title: {
    uz: "Premium mebellar — zamonaviy uylar uchun",
    en: "Premium Furniture for Modern Homes",
    ru: "Премиальная мебель для современного дома",
  },
  hero_subtitle: {
    uz: "Minimalistik dizayn, sifatli materiallar va mukammal ishlov.",
    en: "Minimal design, quality materials, and flawless craft.",
    ru: "Минимализм, высокое качество материалов и безупречное исполнение.",
  },
  hero_cta: { uz: "Katalogni ko'rish", en: "View Catalog", ru: "Смотреть каталог" },

  products_title: { uz: "Mahsulotlar", en: "Products", ru: "Товары" },
  products_subtitle: { uz: "Premium kolleksiyamizni ko'ring va didingizga mosini tanlang.", en: "Browse our premium collection and find your perfect fit.", ru: "Ознакомьтесь с премиальной коллекцией и найдите свой стиль." },
  filters_title: { uz: "Filtrlar", en: "Filters", ru: "Фильтры" },
  search_placeholder: { uz: "Qidiruv...", en: "Search...", ru: "Поиск..." },
  category: { uz: "Kategoriya", en: "Category", ru: "Категория" },
  color: { uz: "Rang", en: "Color", ru: "Цвет" },
  price: { uz: "Narx", en: "Price", ru: "Цена" },
  add_to_cart: { uz: "Savatchaga", en: "Add to cart", ru: "В корзину" },
  sort: { uz: "Saralash", en: "Sort", ru: "Сортировка" },
  sort_new: { uz: "Yangi", en: "New", ru: "Новинки" },
  sort_price_low: { uz: "Arzon", en: "Price: Low", ru: "Цена: низкая" },
  sort_price_high: { uz: "Qimmat", en: "Price: High", ru: "Цена: высокая" },

  promotions_title: { uz: "Aksiyalar", en: "Promotions", ru: "Акции" },
  promotions_subtitle: { uz: "Chegirmalar va maxsus takliflarni qo'ldan boy bermang.", en: "Don't miss discounts and special offers.", ru: "Не пропустите скидки и специальные предложения." },
  ends_in: { uz: "Tugashiga", en: "Ends in", ru: "До конца" },

  about_title: { uz: "Kompaniya haqida", en: "About", ru: "О компании" },
  about_subtitle: { uz: "Bizning maqsadimiz — zamonaviy uylar uchun premium mebellar yaratish.", en: "Our mission is to craft premium furniture for modern homes.", ru: "Наша миссия — создавать премиальную мебель для современного дома." },
  history_title: { uz: "Tariximiz", en: "Our History", ru: "Наша история" },
  about_history_1: { uz: "Toshkentda kichik ustaxonadan yo'lga chiqdik.", en: "Started from a small workshop in Tashkent.", ru: "Начали с небольшой мастерской в Ташкенте." },
  about_history_2: { uz: "Mahalliy bozorda yetakchi brendga aylandik.", en: "Became a leading local brand.", ru: "Стал ведущим местным брендом." },
  about_history_3: { uz: "Eksportni yo'lga qo'yib, xalqaro bozorga chiqdik.", en: "Expanded to international markets.", ru: "Вышли на международные рынки." },
  process_title: { uz: "Ishlab chiqarish jarayoni", en: "Production Process", ru: "Процесс производства" },
  process_1_title: { uz: "Dizayn", en: "Design", ru: "��изайн" },
  process_1_desc: { uz: "Trendlar va ergonomikaga asoslangan konseptlar.", en: "Concepts based on trends and ergonomics.", ru: "Концепции, основанные на трендах и эргономике." },
  process_2_title: { uz: "Materiallar", en: "Materials", ru: "Материалы" },
  process_2_desc: { uz: "Tabiiy yog'och va sifatli to'qimachilik.", en: "Natural wood and premium textiles.", ru: "Натуральная древесина и премиальные ткани." },
  process_3_title: { uz: "Yig'ish va nazorat", en: "Assembly & QA", ru: "Сборка и контроль" },
  process_3_desc: { uz: "Har bir mahsulot qat'iy sifat nazoratidan o'tadi.", en: "Every piece passes strict quality checks.", ru: "Каждое изделие проходит строгий контроль качества." },
  certificates_title: { uz: "Sertifikatlar", en: "Certificates", ru: "Сертификаты" },

  blog_title: { uz: "Blog", en: "Blog", ru: "Блог" },
  blog_subtitle: { uz: "Dizayn tendensiyalari va foydali maslahatlar.", en: "Design trends and useful tips.", ru: "Тренды дизайна и полезные советы." },
  read_more: { uz: "Batafsil", en: "Read more", ru: "Подробнее" },

  contact_title: { uz: "Bog'lanish", en: "Contact", ru: "Контакты" },
  contact_subtitle: { uz: "Savollaringiz bormi? Biz bilan bog'laning.", en: "Have questions? Get in touch.", ru: "Остались вопросы? Свяжитесь с нами." },
  form_name: { uz: "Ism", en: "Name", ru: "Имя" },
  form_phone: { uz: "Telefon", en: "Phone", ru: "Телефон" },
  form_email: { uz: "Email (ixtiyoriy)", en: "Email (optional)", ru: "Email (необязательно)" },
  form_message: { uz: "Xabar", en: "Message", ru: "Сообщение" },
  form_send: { uz: "Yuborish", en: "Send", ru: "Отправить" },
  sending: { uz: "Yuborilmoqda...", en: "Sending...", ru: "Отправка..." },
  form_fill_required: { uz: "Iltimos, barcha majburiy maydonlarni to'ldiring.", en: "Please fill all required fields.", ru: "Пожалуйста, заполните обязательные поля." },

  empty_cart: { uz: "Savatcha bo'sh", en: "Cart is empty", ru: "Корзина пуста" },
  checkout: { uz: "Buyurtma", en: "Checkout", ru: "Оформить" },
};

function getInitialLocale(): Locale {
  if (typeof window === "undefined") return "uz";
  const stored = localStorage.getItem("locale") as Locale | null;
  if (stored) return stored;
  const nav = navigator.language.toLowerCase();
  if (nav.startsWith("ru")) return "ru";
  if (nav.startsWith("en")) return "en";
  return "uz";
}

export const I18nContext = createContext<{
  t: (key: keyof typeof dictionary) => string;
  locale: Locale;
  setLocale: (l: Locale) => void;
}>({ t: (k) => dictionary[k].uz, locale: "uz", setLocale: () => {} });

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);

  useEffect(() => {
    localStorage.setItem("locale", locale);
    document.documentElement.lang = locale === "uz" ? "uz" : locale;
  }, [locale]);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: (key: keyof typeof dictionary) => dictionary[key][locale],
    }),
    [locale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
