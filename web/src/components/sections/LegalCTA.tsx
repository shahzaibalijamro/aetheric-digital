import { Button } from "@/components/ui/Button";

type LegalCTAProps = {
  icon: string;
  heading: string;
  subtitle: string;
  buttonText: string;
  buttonHref?: string;
};

export function LegalCTA({
  icon,
  heading,
  subtitle,
  buttonText,
  buttonHref = "/contact",
}: LegalCTAProps) {
  return (
    <section className="py-[48px] px-[24px] md:px-[40px]">
      <div className="max-w-[1320px] mx-auto bg-[rgba(15,23,42,0.6)] backdrop-blur-[12px] border border-[rgba(184,195,255,0.2)] rounded-[16px] p-[48px] text-center relative overflow-hidden">
        {/* Icon watermark */}
        <div className="absolute top-0 right-0 p-[32px] opacity-10 pointer-events-none">
          <span
            className="material-symbols-outlined leading-none text-[var(--primary)]"
            style={{ fontSize: "120px" }}
          >
            {icon}
          </span>
        </div>

        <h2 className="text-[32px] font-[family-name:var(--font-sora)] font-semibold leading-[1.3] text-[var(--on-surface)] mb-[16px] relative z-10">
          {heading}
        </h2>
        <p className="text-[16px] md:text-[18px] font-[family-name:var(--font-inter)] leading-[1.6] text-[var(--on-surface-variant)] mb-[32px] max-w-[576px] mx-auto relative z-10">
          {subtitle}
        </p>
        <div className="relative z-10">
          <Button variant="primary" size="md" href={buttonHref}>
            {buttonText}
          </Button>
        </div>
      </div>
    </section>
  );
}
