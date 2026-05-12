"use client";

import Link from "next/link";
import { brand } from "@/data/landingContent";

export function FinalCta() {
  const waLink = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent("Hi APC Solar, I want to schedule a free home solar consultation.")}`;

  return (
    <section id="final-cta" className="pb-24 pt-14 md:pb-28 md:pt-20">
      <div className="section-shell">
        <div className="relative overflow-hidden rounded-4xl border border-slate-200 bg-white p-7 shadow-glass-soft md:p-12">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand-navy">Speak directly with APC Solar</p>
            <h2 className="display-heading text-3xl leading-tight text-brand-ink md:text-5xl">
              Get expert guidance for your home in one call.
            </h2>
            <p className="max-w-2xl text-sm leading-7 text-brand-slate md:text-base">
              We keep it simple and transparent. Talk to our team, get clear system recommendations, and move forward only when you are confident.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href={brand.callLink}
                className="focus-ring inline-flex items-center justify-center rounded-full bg-brand-gold px-6 py-3 text-sm font-semibold text-brand-ink transition-transform duration-300 ease-spring hover:-translate-y-0.5"
              >
                Call Now
              </Link>
              <Link
                href={waLink}
                target="_blank"
                rel="noreferrer"
                className="focus-ring group inline-flex items-center justify-center gap-2 rounded-full border border-brand-navy/20 bg-brand-navy px-6 py-3 text-sm font-semibold text-white transition-transform duration-300 ease-spring hover:-translate-y-0.5"
              >
                <span className="inline-flex h-5 w-5 items-center justify-center">
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                    <path d="M20.52 3.48A11.9 11.9 0 0 0 12.06 0C5.58 0 .3 5.28.3 11.76c0 2.07.54 4.08 1.56 5.85L0 24l6.57-1.8a11.7 11.7 0 0 0 5.49 1.38h.01c6.48 0 11.76-5.28 11.76-11.76 0-3.14-1.22-6.08-3.31-8.34ZM12.07 21.6h-.01a9.75 9.75 0 0 1-4.97-1.37l-.36-.21-3.9 1.07 1.05-3.8-.24-.39a9.73 9.73 0 0 1-1.49-5.14c0-5.41 4.4-9.81 9.82-9.81 2.62 0 5.08 1.02 6.93 2.88a9.73 9.73 0 0 1 2.88 6.93c0 5.42-4.4 9.82-9.81 9.82Zm5.38-7.35c-.29-.15-1.72-.85-1.98-.95-.27-.1-.46-.15-.66.15-.2.29-.76.95-.93 1.14-.17.2-.34.22-.63.08-.29-.15-1.23-.45-2.34-1.43-.86-.77-1.45-1.72-1.62-2.01-.17-.29-.02-.45.13-.59.13-.13.29-.34.44-.5.15-.17.2-.29.3-.49.1-.2.05-.37-.02-.52-.08-.15-.66-1.6-.9-2.19-.24-.58-.49-.5-.66-.51l-.56-.01c-.2 0-.52.08-.79.37-.27.29-1.05 1.03-1.05 2.52 0 1.48 1.08 2.92 1.23 3.12.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.09 1.72-.7 1.96-1.38.24-.67.24-1.25.17-1.37-.07-.12-.27-.2-.56-.35Z" />
                  </svg>
                </span>
                WhatsApp
              </Link>
            </div>
            <p className="text-xs text-brand-slate">
              Trusted installations across Karachi. Clear pricing. Long-term support.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
