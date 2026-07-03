import { motion } from "framer-motion";
import { BRAND } from "../data/content";
import SmokeRise from "./SmokeRise";

export default function Contact() {
  return (
    <section id="contact" className="relative bg-charcoal-light py-28 md:py-36 px-6 overflow-hidden">
      <SmokeRise />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative max-w-2xl mx-auto text-center"
      >
        <p className="font-mono text-[11px] tracking-[0.35em] text-ember uppercase mb-4">
          Visit Us
        </p>
        <h2 className="font-display text-4xl md:text-6xl text-basmati mb-6">
          {BRAND.area}, {BRAND.city}
        </h2>
        <p className="text-basmati/65 mb-10 max-w-md mx-auto">
          Dine in, take away, or order for delivery — reach out on Instagram
          or Facebook for today's specials and reservations.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={BRAND.instagram}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs uppercase tracking-[0.25em] bg-ember text-charcoal px-8 py-3.5 rounded-sm hover:bg-ember-light transition-colors focus-ring"
          >
            Message on Instagram
          </a>
          <a
            href={BRAND.facebook}
            target="_blank"
            rel="noreferrer"
            className="font-mono text-xs uppercase tracking-[0.25em] border border-basmati/30 text-basmati px-8 py-3.5 rounded-sm hover:border-ember hover:text-ember transition-colors focus-ring"
          >
            Facebook Page
          </a>
        </div>
      </motion.div>
    </section>
  );
}
