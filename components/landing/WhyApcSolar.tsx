"use client";

import { motion } from "framer-motion";
import { whyApcRows } from "@/data/landingContent";

export function WhyApcSolar() {
  return (
    <section id="why-apc" className="py-16 md:py-24">
      <div className="section-shell">
        <div className="mb-8 max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-navy">Why APC Solar</p>
          <h2 className="display-heading font-[var(--font-heading)] text-3xl text-brand-ink md:text-5xl">
            Premium delivery compared with typical market installations.
          </h2>
        </div>

        <div className="overflow-hidden rounded-4xl border border-slate-200/70 shadow-brand-card">
          <div className="grid grid-cols-3 bg-brand-navy px-4 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-white md:px-8 md:text-sm">
            <span>Feature</span>
            <span>APC Solar</span>
            <span>Typical Provider</span>
          </div>
          {whyApcRows.map((row, idx) => (
            <motion.div
              key={row.feature}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.32, delay: idx * 0.03, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 border-t border-slate-200 bg-white md:grid-cols-3"
            >
              <div className="px-4 py-5 font-semibold text-brand-ink md:px-8">{row.feature}</div>
              <div className="px-4 py-5 text-sm leading-7 text-brand-slate md:px-8">{row.apc}</div>
              <div className="px-4 py-5 text-sm leading-7 text-slate-500 md:px-8">{row.typical}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
