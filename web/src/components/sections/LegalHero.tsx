import { Pulse } from "@/components/ui/Pulse";

type LegalHeroProps = {
  label?: string;
  heading: React.ReactNode;
  subtitle: string;
  children?: React.ReactNode;
};

export function LegalHero({
  label = "Legal",
  heading,
  subtitle,
  children,
}: LegalHeroProps) {
  return (
    <section className="relative pt-[120px] pb-[48px] text-center max-w-[1320px] mx-auto px-[24px] md:px-[80px]">
      {/* Atmospheric Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[rgba(46,91,255,0.1)] blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center justify-center gap-[8px] mb-[16px]">
          <Pulse />
          <span className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--primary)]">
            {label}
          </span>
        </div>

        <h1 className="text-[40px] md:text-[64px] font-[family-name:var(--font-sora)] font-bold leading-[1.1] tracking-[-0.02em] text-[var(--on-surface)] mb-[16px]">
          {heading}
        </h1>

        <p className="text-[16px] md:text-[18px] font-[family-name:var(--font-inter)] leading-[1.6] text-[var(--on-surface-variant)] max-w-[672px] mx-auto">
          {subtitle}
        </p>

        {children && <div className="mt-[32px]">{children}</div>}
      </div>
    </section>
  );
}
