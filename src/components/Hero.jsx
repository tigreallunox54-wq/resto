import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HERO_WORDS, HERO_VIDEO, BRAND } from "../data/content";
import SmokeRise from "./SmokeRise";

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setWordIndex((i) => (i + 1) % HERO_WORDS.length), 1900);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-charcoal">
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-45"
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.pexels.com/photos/7426867/pexels-photo-7426867.jpeg?auto=compress&cs=tinysrgb&w=1600"
      >
        <source src={HERO_VIDEO} type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/50 to-charcoal" />
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent" />
      <SmokeRise />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="font-mono text-[11px] md:text-xs tracking-[0.4em] text-ember uppercase mb-6"
        >
          {BRAND.area} · {BRAND.city}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.9, ease: "easeOut" }}
          className="font-display text-5xl sm:text-6xl md:text-8xl text-basmati leading-[0.95]"
        >
          Sheikh Al Mandi
        </motion.h1>

        <div className="h-14 md:h-20 flex items-center justify-center mt-4 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.span
              key={wordIndex}
              initial={{ opacity: 0, y: 16, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -16, filter: "blur(4px)" }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="font-arabic italic text-3xl md:text-5xl text-ember/90"
            >
              {HERO_WORDS[wordIndex]}
            </motion.span>
          </AnimatePresence>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="mt-6 max-w-md text-basmati/70 font-body text-sm md:text-base"
        >
          {BRAND.tagline} — slow-smoked mandi, charcoal grills, and 100% halal
          kitchen, made the way Karachi loves it.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.7 }}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <a
            href="#menu"
            className="font-mono text-xs uppercase tracking-[0.25em] bg-ember text-charcoal px-8 py-3.5 rounded-sm hover:bg-ember-light transition-colors focus-ring"
          >
            View Menu
          </a>
          <a
            href={BRAND.instagram}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs uppercase tracking-[0.25em] border border-basmati/30 text-basmati px-8 py-3.5 rounded-sm hover:border-ember hover:text-ember transition-colors focus-ring"
          >
            @sheikhalmandi.pk
          </a>
        </motion.div>
      </div>

      <div className="divider-diamond absolute bottom-6 left-1/2 -translate-x-1/2 w-40 opacity-60">
        <span className="text-ember text-xs">✦</span>
      </div>
    </section>
  );
}
