import { BRAND } from "../data/content";

export default function Footer() {
  return (
    <footer className="bg-charcoal border-t border-ember/10 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-display text-basmati/80 text-sm">
          Sheikh <span className="text-ember">Al Mandi</span>
        </span>
        <p className="font-mono text-[10px] uppercase tracking-widest text-smoke text-center">
          {BRAND.tagline} · {BRAND.city}
        </p>
        <p className="font-mono text-[10px] uppercase tracking-widest text-smoke">
          100% Halal
        </p>
      </div>
    </footer>
  );
}
