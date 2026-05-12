"use client";

import { motion } from "framer-motion";
import { trustPoints } from "@/data/landingContent";

export function TrustStats() {
  return (
    <section aria-label="Trust and quality proof" className="py-16 md:py-24">
      <div className="section-shell">
        <div className="deep-panel relative overflow-hidden rounded-4xl p-8 text-white md:p-12">
          <div className="grain-overlay" />
          <div className="relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">Why homeowners trust APC Solar</p>
              <h2 className="display-heading font-[var(--font-heading)] text-3xl leading-tight md:text-4xl">
                High-quality systems, installed with precision and accountability.
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {trustPoints.map((item, i) => (
                <motion.article
                  key={item}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.35, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md"
                >
                  <p className="text-sm leading-7 text-white/90">{item}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
