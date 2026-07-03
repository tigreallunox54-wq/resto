import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

export default function About() {
  return (
    <section id="about" className="relative bg-charcoal py-28 md:py-36 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="relative"
        >
          <div className="aspect-[4/5] overflow-hidden rounded-sm">
            <img
              src="https://images.pexels.com/photos/17139829/pexels-photo-17139829.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Friends sharing a mandi feast together"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 hidden md:flex h-32 w-32 items-center justify-center rounded-full border border-ember/40 bg-charcoal text-center">
            <span className="font-display text-ember text-sm leading-tight px-3">
              Est. in the heart of Korangi
            </span>
          </div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <p className="font-mono text-[11px] tracking-[0.35em] text-ember uppercase mb-4">
            Our Story
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-basmati leading-tight mb-6">
            Where the coals never go cold.
          </h2>
          <p className="text-basmati/70 leading-relaxed mb-4">
            Sheikh Al Mandi brings the Arabian Peninsula's most cherished
            dish to Korangi Crossing — mutton and chicken slow-smoked over
            open coals, layered with saffron basmati, and finished the way
            it's been done for generations.
          </p>
          <p className="text-basmati/70 leading-relaxed mb-8">
            Every cut is halal, every spice blend is made in-house, and every
            platter is built to be shared — because mandi was never meant to
            be eaten alone.
          </p>

          <div className="divider-diamond mb-8">
            <span className="text-ember text-xs">✦</span>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {[
              ["100%", "Halal Kitchen"],
              ["Est.", "Korangi Crossing"],
              ["5.1K+", "Community"],
            ].map(([num, label]) => (
              <div key={label}>
                <p className="font-display text-2xl md:text-3xl text-ember">{num}</p>
                <p className="font-mono text-[10px] uppercase tracking-widest text-basmati/60 mt-1">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
