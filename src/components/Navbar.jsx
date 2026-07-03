import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BRAND } from "../data/content";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
        scrolled ? "bg-charcoal/90 backdrop-blur-md border-b border-ember/10" : "bg-transparent"
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 md:px-10 py-4">
        <a href="#top" className="group flex items-baseline gap-2 focus-ring rounded">
          <span className="font-display text-xl md:text-2xl text-basmati tracking-wide">
            Sheikh <span className="text-ember">Al Mandi</span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-9 font-mono text-[11px] uppercase tracking-[0.2em] text-basmati/80">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="relative hover:text-ember transition-colors focus-ring rounded">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-block font-mono text-[11px] uppercase tracking-[0.2em] border border-ember/50 text-ember px-5 py-2.5 rounded-sm hover:bg-ember hover:text-charcoal transition-colors focus-ring"
        >
          Order Now
        </a>

        <button
          onClick={() => setOpen((o) => !o)}
          className="md:hidden text-basmati focus-ring rounded p-2"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <div className="w-6 space-y-1.5">
            <span className={`block h-px bg-current transition-transform ${open ? "translate-y-1.5 rotate-45" : ""}`} />
            <span className={`block h-px bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
            <span className={`block h-px bg-current transition-transform ${open ? "-translate-y-1.5 -rotate-45" : ""}`} />
          </div>
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-charcoal border-t border-ember/10 px-6 py-6 flex flex-col gap-5 font-mono text-sm uppercase tracking-widest text-basmati/85">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="focus-ring rounded">
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="text-ember">
            Order Now
          </a>
        </div>
      )}
    </motion.header>
  );
}
