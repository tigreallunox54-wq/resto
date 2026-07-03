import { motion } from "framer-motion";
import { MENU } from "../data/content";

export default function Menu() {
  return (
    <section id="menu" className="relative bg-charcoal-light py-28 md:py-36 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="font-mono text-[11px] tracking-[0.35em] text-ember uppercase mb-4">
            The Menu
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-basmati">
            Built to be shared
          </h2>
        </motion.div>

        <div className="space-y-16">
          {MENU.map((section, si) => (
            <motion.div
              key={section.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: si * 0.05 }}
            >
              <div className="divider-diamond mb-8">
                <h3 className="font-display text-xl md:text-2xl text-ember whitespace-nowrap px-2">
                  {section.category}
                </h3>
              </div>

              <ul className="space-y-6">
                {section.items.map((item) => (
                  <li key={item.name} className="flex items-baseline justify-between gap-6 group">
                    <div>
                      <p className="font-display text-lg md:text-xl text-basmati group-hover:text-ember transition-colors">
                        {item.name}
                      </p>
                      <p className="text-basmati/55 text-sm mt-1 max-w-md">{item.desc}</p>
                    </div>
                    <span className="font-mono text-sm text-smoke shrink-0">{item.price}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <p className="text-center font-mono text-[10px] uppercase tracking-widest text-smoke mt-16">
          Prices vary by cut &amp; season — ask in-store or on Instagram
        </p>
      </div>
    </section>
  );
}
