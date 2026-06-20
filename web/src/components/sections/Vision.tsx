import { SectionHeader } from "@/components/ui/SectionHeader";

export function Vision() {
  return (
    <section className="py-[48px] bg-[var(--surface-dim)] overflow-hidden">
      <div className="max-w-[896px] mx-auto px-[24px] md:px-[80px] text-center">
        <SectionHeader
          label="OUR VISION"
          title="Engineered for Excellence, Designed for Humans"
        />
        <p className="text-[18px] font-[family-name:var(--font-inter)] leading-[1.6] text-[var(--on-surface-variant)] mb-[48px]">
          At Aetheric Digital, we believe technology should be an invisible force that empowers your business. Our mission is to bridge the gap between complex engineering and elegant design. Founded on the principles of speed, security, and scalability, we&apos;ve helped hundreds of startups and enterprises transition into the digital-first era with confidence.
        </p>
        <div className="grid grid-cols-2 gap-[48px] max-w-[672px] mx-auto">
          <div>
            <div className="text-[40px] font-[family-name:var(--font-sora)] font-bold text-[var(--primary)]">
              250+
            </div>
            <div className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--on-surface-variant)]">
              Projects Delivered
            </div>
          </div>
          <div>
            <div className="text-[40px] font-[family-name:var(--font-sora)] font-bold text-[var(--secondary)]">
              99%
            </div>
            <div className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--on-surface-variant)]">
              Client Retention
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
