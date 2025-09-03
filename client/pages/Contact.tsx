import { useI18n } from "@/lib/i18n";
import { useState } from "react";
import { toast } from "sonner";

export default function Contact() {
  const { t } = useI18n();
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (!data.get("name") || !data.get("phone") || !data.get("message")) {
      toast.error(t("form_fill_required"));
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      form.reset();
      toast.success(t("form_sent"));
    }, 800);
  }

  return (
    <div className="container py-10 md:py-14 grid gap-10 lg:grid-cols-2">
      <div>
        <h1 className="font-display text-4xl md:text-5xl">{t("contact_title")}</h1>
        <p className="mt-2 text-foreground/70 max-w-2xl">{t("contact_subtitle")}</p>

        <div className="mt-6 grid gap-3 text-sm">
          <p><span className="font-medium">{t("phone")}:</span> +998 (90) 123-45-67</p>
          <p><span className="font-medium">Email:</span> info@luxmebel.uz</p>
          <p><span className="font-medium">Telegram:</span> @luxmebel</p>
          <p><span className="font-medium">Address:</span> Mirzo Ulug'bek tumani, Toshkent</p>
        </div>

        <div className="mt-6 rounded-xl overflow-hidden border">
          <iframe
            title="map"
            src="https://maps.google.com/maps?q=Tashkent&t=&z=11&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="300"
            loading="lazy"
          />
        </div>
      </div>

      <form onSubmit={onSubmit} className="rounded-2xl border bg-card p-6 shadow-sm grid gap-4">
        <div>
          <label className="text-sm font-medium" htmlFor="name">{t("form_name")}</label>
          <input id="name" name="name" className="mt-1 w-full rounded-md border bg-background/60 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold" required />
        </div>
        <div>
          <label className="text-sm font-medium" htmlFor="phone">{t("form_phone")}</label>
          <input id="phone" name="phone" className="mt-1 w-full rounded-md border bg-background/60 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold" required />
        </div>
        <div>
          <label className="text-sm font-medium" htmlFor="email">{t("form_email")}</label>
          <input id="email" type="email" name="email" className="mt-1 w-full rounded-md border bg-background/60 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold" />
        </div>
        <div>
          <label className="text-sm font-medium" htmlFor="message">{t("form_message")}</label>
          <textarea id="message" name="message" rows={5} className="mt-1 w-full rounded-md border bg-background/60 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gold" required />
        </div>
        <button disabled={submitting} className="rounded-md bg-gold text-background py-2 font-medium hover:bg-gold/90 transition-colors disabled:opacity-60">
          {submitting ? t("sending") : t("form_send")}
        </button>
      </form>
    </div>
  );
}
