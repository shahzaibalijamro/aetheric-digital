export function TrustedBy() {
  const brands = ["Google", "Apple", "Microsoft", "Meta", "Amazon", "Netflix"];

  return (
    <section className="py-[32px] bg-[var(--surface-dim)] overflow-hidden border-y border-[var(--outline-variant)]">
      <div className="relative flex overflow-hidden gap-[32px]">
        <div className="flex shrink-0 justify-around min-w-full animate-[scroll_30s_linear_infinite] gap-[32px]">
          {brands.map((brand) => (
            <span
              key={brand}
              className="text-[24px] font-[family-name:var(--font-sora)] font-bold text-[rgba(212,228,250,0.4)] hover:text-[var(--primary)] transition-colors cursor-default whitespace-nowrap"
            >
              {brand}
            </span>
          ))}
        </div>
        <div className="flex shrink-0 justify-around min-w-full animate-[scroll_30s_linear_infinite] gap-[32px]">
          {brands.map((brand) => (
            <span
              key={brand}
              className="text-[24px] font-[family-name:var(--font-sora)] font-bold text-[rgba(212,228,250,0.4)] hover:text-[var(--primary)] transition-colors cursor-default whitespace-nowrap"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
