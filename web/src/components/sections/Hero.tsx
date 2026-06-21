import { Button } from "@/components/ui/Button";
import { Pulse } from "@/components/ui/Pulse";

export function Hero() {
  return (
    <section className="relative pt-[160px] pb-[96px] overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-r from-[#2e5bff]/20 to-[#571bc1]/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-[1320px] mx-auto px-[24px] md:px-[40px] text-center">
        <div className="flex items-center justify-center mb-[16px] gap-[8px]">
          <Pulse />
          <span className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--primary)]">
            DIGITAL CRAFTSMANSHIP
          </span>
        </div>

        <h1 className="text-[40px] md:text-[64px] font-[family-name:var(--font-sora)] font-bold leading-[1.1] tracking-[-0.02em] mb-[32px] max-w-[900px] mx-auto text-[var(--on-surface)]">
          We Build Digital Products That{" "}
          <span className="text-[var(--primary)]">Scale Businesses</span>
        </h1>

        <p className="text-[18px] font-[family-name:var(--font-inter)] leading-[1.6] text-[var(--on-surface-variant)] max-w-[672px] mx-auto mb-[48px]">
          Precision-engineered software and immersive UI/UX design for tech-forward enterprises and ambitious startups.
        </p>

        <div className="flex flex-col md:flex-row gap-[16px] justify-center">
          <Button variant="primary" size="md" href="/contact">
            Get a Free Consultation
          </Button>
          <Button variant="ghost" size="md" href="/portfolio">
            View Our Work
          </Button>
        </div>
      </div>
    </section>
  );
}
