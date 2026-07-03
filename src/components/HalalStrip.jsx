const WORDS = ["100% Halal", "✦", "Slow-Smoked", "✦", "Family Owned", "✦", "Karachi Made", "✦"];

export default function HalalStrip() {
  return (
    <div className="relative bg-maroon border-y border-ember/20 py-4 overflow-hidden">
      <div className="flex whitespace-nowrap animate-shimmer-marquee gap-8">
        {[...Array(2)].map((_, dup) => (
          <div key={dup} className="flex gap-8 shrink-0">
            {WORDS.map((w, i) => (
              <span
                key={`${dup}-${i}`}
                className={
                  w === "✦"
                    ? "text-ember/50 font-mono text-xs"
                    : "font-mono text-xs uppercase tracking-[0.3em] text-basmati/85"
                }
              >
                {w}
              </span>
            ))}
          </div>
        ))}
      </div>
      <style>{`
        @keyframes shimmer-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-shimmer-marquee {
          animation: shimmer-marquee 22s linear infinite;
          width: max-content;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-shimmer-marquee { animation: none; }
        }
      `}</style>
    </div>
  );
}
