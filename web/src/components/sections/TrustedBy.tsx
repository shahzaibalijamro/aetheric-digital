type TrustedByProps = {
  logos?: string[];
};

const defaultLogos = ["Google", "Apple", "Microsoft", "Meta", "Amazon", "Netflix"];

export function TrustedBy({ logos = defaultLogos }: TrustedByProps) {
  return (
    <section className="py-[32px] bg-[var(--surface-dim)] overflow-hidden border-y border-[var(--outline-variant)]">
      <div className="relative flex overflow-hidden gap-[32px]">
        <div className="flex shrink-0 justify-around min-w-full animate-[scroll_30s_linear_infinite] gap-[32px]">
          {logos.map((logo) => (
            <span
              key={logo}
              className="text-[24px] font-[family-name:var(--font-sora)] font-bold text-[rgba(212,228,250,0.4)] hover:text-[var(--primary)] transition-colors cursor-default whitespace-nowrap"
            >
              {logo}
            </span>
          ))}
        </div>
        <div className="flex shrink-0 justify-around min-w-full animate-[scroll_30s_linear_infinite] gap-[32px]">
          {logos.map((logo) => (
            <span
              key={`dup-${logo}`}
              className="text-[24px] font-[family-name:var(--font-sora)] font-bold text-[rgba(212,228,250,0.4)] hover:text-[var(--primary)] transition-colors cursor-default whitespace-nowrap"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
