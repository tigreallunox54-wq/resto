import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LOADER_WORDS, BRAND } from "../data/content";

export default function Loader({ onDone }) {
  const [index, setIndex] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (index >= LOADER_WORDS.length - 1) {
      const t = setTimeout(() => setExiting(true), 550);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setIndex((i) => i + 1), 380);
    return () => clearTimeout(t);
  }, [index]);

  useEffect(() => {
    if (exiting) {
      const t = setTimeout(onDone, 900);
      return () => clearTimeout(t);
    }
  }, [exiting, onDone]);

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-charcoal"
          exit={{ clipPath: "circle(0% at 50% 50%)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* ember glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,rgba(212,163,68,0.12),transparent_60%)]" />

          <div className="relative h-24 flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -18, filter: "blur(6px)" }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className={
                  index === LOADER_WORDS.length - 1
                    ? "font-display text-4xl md:text-6xl text-ember tracking-wide"
                    : "font-arabic text-3xl md:text-5xl text-basmati/90"
                }
              >
                {LOADER_WORDS[index]}
              </motion.span>
            </AnimatePresence>
          </div>

          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 120 }}
            transition={{ duration: 2.2, ease: "linear" }}
            className="mt-6 h-px bg-gradient-to-r from-transparent via-ember to-transparent"
          />
          <p className="mt-4 font-mono text-[10px] tracking-[0.35em] text-smoke uppercase">
            {BRAND.name}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
