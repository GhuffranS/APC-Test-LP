import { Benefits } from "@/components/landing/Benefits";
import { Faq } from "@/components/landing/Faq";
import { FinalCta } from "@/components/landing/FinalCta";
import { FloatingWhatsapp } from "@/components/landing/FloatingWhatsapp";
import { Hero } from "@/components/landing/Hero";
import { Navbar } from "@/components/landing/Navbar";
import { ProcessTimeline } from "@/components/landing/ProcessTimeline";
import { Savings } from "@/components/landing/Savings";
import { Testimonials } from "@/components/landing/Testimonials";
import { TrustStats } from "@/components/landing/TrustStats";
import { WhyApcSolar } from "@/components/landing/WhyApcSolar";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <TrustStats />
      <Benefits />
      <WhyApcSolar />
      <ProcessTimeline />
      <Savings />
      <Testimonials />
      <Faq />
      <FinalCta />
      <FloatingWhatsapp />
    </main>
  );
}
