"use client";

import { motion } from "framer-motion";
import { benefits } from "@/data/landingContent";

export function Benefits() {
  return (
    <section id="benefits" className="py-16 md:py-24">
      <div className="section-shell">
        <div className="mb-10 max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-navy">Benefits for Karachi homeowners</p>
          <h2 className="display-heading font-[var(--font-heading)] text-3xl text-brand-ink md:text-5xl">
            Built for savings, comfort, and long-term confidence.
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {benefits.map((item, i) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.35, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-3xl p-6 shadow-glass-soft transition-transform duration-300 ease-spring hover:-translate-y-1"
            >
              <div className="mb-4 inline-flex rounded-full bg-brand-gold/25 px-3 py-1 text-xs font-semibold text-brand-navy">
                Benefit {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="font-[var(--font-heading)] text-2xl text-brand-ink">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-brand-slate">{item.copy}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
