import { Button } from "@/components/ui/Button";

export function CTA() {
  return (
    <section className="py-[48px] px-[24px] md:px-[40px]">
      <div className="max-w-[1320px] mx-auto bg-[rgba(15,23,42,0.6)] backdrop-blur-[12px] border border-[var(--outline-variant)] rounded-[16px] p-[48px] text-center relative overflow-hidden">
        <div className="absolute -top-[96px] -right-[96px] w-[256px] h-[256px] bg-[rgba(46,91,255,0.15)] rounded-full blur-[80px] pointer-events-none" />
        <div className="absolute -bottom-[96px] -left-[96px] w-[256px] h-[256px] bg-[rgba(87,27,193,0.15)] rounded-full blur-[80px] pointer-events-none" />

        <div className="relative z-10">
          <span className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--primary)] mb-[16px] block">
            GET STARTED
          </span>
          <h2 className="text-[32px] md:text-[40px] font-[family-name:var(--font-sora)] font-bold leading-[1.2] text-[var(--on-surface)] mb-[16px]">
            Ready to Build Something Great?
          </h2>
          <p className="text-[16px] md:text-[18px] font-[family-name:var(--font-inter)] leading-[1.6] text-[var(--on-surface-variant)] mb-[32px] max-w-[600px] mx-auto">
            Let&apos;s discuss your project and discover how we can bring your vision to life with precision and speed.
          </p>
          <div className="flex flex-col md:flex-row gap-[16px] justify-center">
            <Button variant="primary" size="md" href="/contact">
              Start Your Project
            </Button>
            <Button variant="ghost" size="md" href="/about">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
