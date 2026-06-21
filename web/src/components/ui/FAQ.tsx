type FAQItem = {
  q: string;
  a: string;
  open?: boolean;
};

type FAQProps = {
  heading: string;
  items: FAQItem[];
};

export function FAQ({ heading, items }: FAQProps) {
  return (
    <section className="max-w-[896px] mx-auto px-[24px] md:px-[40px] py-[48px]">
      <h2 className="text-[32px] font-[family-name:var(--font-sora)] font-semibold leading-[1.3] text-[var(--on-surface)] mb-[48px] text-center">
        {heading}
      </h2>
      <div className="space-y-[24px]">
        {items.map((item) => (
          <details key={item.q} className="group" open={item.open}>
            <summary className="flex justify-between items-center p-[24px] cursor-pointer list-none bg-[rgba(15,23,42,0.6)] backdrop-blur-[12px] border border-[var(--outline-variant)] rounded-[16px] group-open:rounded-b-none group-open:border-b-0 hover:border-[rgba(184,195,255,0.3)] transition-colors">
              <span className="text-[20px] font-[family-name:var(--font-sora)] font-semibold text-[var(--on-surface)]">
                {item.q}
              </span>
              <span className="material-symbols-outlined text-[var(--primary)] group-open:rotate-180 transition-transform">
                expand_more
              </span>
            </summary>
            <div className="px-[24px] pb-[24px] text-[16px] font-[family-name:var(--font-inter)] leading-[1.6] text-[var(--on-surface-variant)] bg-[rgba(15,23,42,0.6)] backdrop-blur-[12px] rounded-b-[16px] border border-[var(--outline-variant)] border-t-0">
              {item.a}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
