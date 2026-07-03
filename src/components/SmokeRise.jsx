export default function SmokeRise({ className = "" }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {[...Array(6)].map((_, i) => (
        <span
          key={i}
          className="absolute bottom-0 block rounded-full bg-basmati/10 blur-xl animate-rise"
          style={{
            left: `${12 + i * 15}%`,
            width: `${40 + (i % 3) * 20}px`,
            height: `${40 + (i % 3) * 20}px`,
            animationDelay: `${i * 1.1}s`,
            animationDuration: `${5 + (i % 3)}s`,
          }}
        />
      ))}
    </div>
  );
}
