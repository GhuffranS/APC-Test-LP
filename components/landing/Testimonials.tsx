"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/data/landingContent";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 md:py-24">
      <div className="section-shell">
        <div className="mb-10 max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-navy">Client voices</p>
          <h2 className="display-heading font-[var(--font-heading)] text-3xl text-brand-ink md:text-5xl">
            Trusted by homeowners who demanded quality.
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item, i) => (
            <motion.figure
              key={item.name}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.35, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="glass rounded-3xl p-6 shadow-glass-soft"
            >
              <blockquote className="text-sm leading-8 text-brand-slate">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 border-t border-slate-200 pt-3">
                <p className="font-semibold text-brand-ink">{item.name}</p>
                <p className="text-xs tracking-wide text-brand-slate">{item.area}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
