import { Link } from "react-router-dom";

export default function Placeholder({ title }: { title: string }) {
  return (
    <div className="container py-24">
      <h1 className="font-display text-4xl">{title}</h1>
      <p className="mt-2 text-foreground/70 max-w-2xl">
        Ushbu sahifa hozircha tayyor. Keyingi bosqichda to'liq funksional imkoniyatlar qo'shamiz.
      </p>
      <Link className="mt-6 inline-flex rounded-full bg-gold text-background px-6 py-2" to="/">
        Bosh sahifa
      </Link>
    </div>
  );
}
