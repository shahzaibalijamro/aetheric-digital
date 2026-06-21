type SectionHeaderProps = {
  label: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

export function SectionHeader({
  label,
  title,
  subtitle,
  align = "center",
}: SectionHeaderProps) {
  return (
    <div
      className={`flex mb-4 md:mb-8 flex-col ${align === "left" ? "items-center text-center md:items-start md:text-start" : "items-center text-center"
        }`}
    >
      <span className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--primary)] mb-[16px]">
        {label}
      </span>
      <h2 className="text-[32px] md:text-[40px] font-[family-name:var(--font-sora)] font-bold leading-[1.2] text-[var(--on-surface)] tracking-[-0.02em] max-w-[600px]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-[16px] text-[16px] md:text-[18px] font-[family-name:var(--font-inter)] leading-[1.6] text-[var(--on-surface-variant)] max-w-[600px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
