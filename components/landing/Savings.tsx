"use client";

import { motion } from "framer-motion";
import { savingsCards } from "@/data/landingContent";

export function Savings() {
  return (
    <section id="savings" className="py-16 md:py-24">
      <div className="section-shell">
        <div className="deep-panel relative overflow-hidden rounded-4xl p-8 text-white md:p-12">
          <div className="grain-overlay" />
          <div className="relative space-y-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-gold">ROI and savings preview</p>
              <h2 className="display-heading font-[var(--font-heading)] text-3xl md:text-5xl">
                Investment clarity before you commit.
              </h2>
              <p className="text-sm leading-7 text-white/85 md:text-base">
                Estimate scenarios based on high-consumption Karachi homes. Exact numbers are finalized after your site survey and load profiling.
              </p>
            </div>
            <div className="grid gap-4 lg:grid-cols-3">
              {savingsCards.map((card, i) => (
                <motion.article
                  key={card.plan}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.35, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-3xl border border-white/20 bg-white/10 p-5 backdrop-blur-lg"
                >
                  <p className="text-xs uppercase tracking-[0.12em] text-brand-gold">{card.plan}</p>
                  <div className="mt-4 space-y-2 text-sm">
                    <p className="flex items-center justify-between">
                      <span className="text-white/75">Current Bill</span>
                      <span className="font-semibold">{card.bill}</span>
                    </p>
                    <p className="flex items-center justify-between">
                      <span className="text-white/75">Post Solar</span>
                      <span className="font-semibold">{card.postSolar}</span>
                    </p>
                    <p className="flex items-center justify-between border-t border-white/20 pt-2">
                      <span className="text-white/75">Estimated Payback</span>
                      <span className="font-semibold text-brand-gold">{card.payback}</span>
                    </p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
