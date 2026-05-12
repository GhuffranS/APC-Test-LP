"use client";

import { motion } from "framer-motion";
import { processSteps } from "@/data/landingContent";

export function ProcessTimeline() {
  return (
    <section id="process" className="py-16 md:py-24">
      <div className="section-shell">
        <div className="mb-10 max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-navy">Simple 4-step journey</p>
          <h2 className="display-heading font-[var(--font-heading)] text-3xl text-brand-ink md:text-5xl">
            Structured execution from consultation to activation.
          </h2>
        </div>
        <div className="relative grid gap-5 md:grid-cols-2">
          <div className="absolute left-4 top-6 hidden h-[82%] w-px bg-brand-navy/20 md:block" />
          {processSteps.map((step, index) => (
            <motion.article
              key={step.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -10 : 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.35, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-3xl border border-brand-navy/10 bg-white p-6 shadow-glass-soft"
            >
              <div className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-brand-navy text-sm font-bold text-white">
                {index + 1}
              </div>
              <h3 className="font-[var(--font-heading)] text-2xl text-brand-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-7 text-brand-slate">{step.copy}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
