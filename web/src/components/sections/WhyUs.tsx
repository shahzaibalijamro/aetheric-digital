export function WhyUs() {
  const reasons = [
    {
      icon: "♾️",
      title: "End-to-End",
      description:
        "We handle everything from ideation to launch and maintenance.",
      color: "primary",
    },
    {
      icon: "🚀",
      title: "Scalable",
      description:
        "Architectures designed to grow with your user base without friction.",
      color: "secondary",
    },
    {
      icon: "✅",
      title: "User-Focused",
      description:
        "Every decision is backed by user research and behavioral data.",
      color: "primary",
    },
    {
      icon: "⚡",
      title: "Agile",
      description:
        "Rapid prototyping and iterative development for faster time-to-market.",
      color: "secondary",
    },
  ];

  return (
    <section className="py-[48px] max-w-[1320px] mx-auto px-[24px] md:px-[80px]">
      <div className="text-center mb-[48px]">
        <h2 className="text-[32px] md:text-[40px] font-[family-name:var(--font-sora)] font-bold leading-[1.2] text-[var(--on-surface)]">
          Why Clients Choose Aetheric
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[24px]">
        {reasons.map((reason) => (
          <div
            key={reason.title}
            className="p-[24px] border border-[rgba(67,70,86,0.2)] rounded-[12px] hover:bg-[rgba(255,255,255,0.05)] transition-all"
          >
            <span
              className={`text-[32px] mb-[16px] block ${
                reason.color === "primary"
                  ? "text-[var(--primary)]"
                  : "text-[var(--secondary)]"
              }`}
            >
              {reason.icon}
            </span>
            <h4 className="text-[18px] font-[family-name:var(--font-sora)] font-bold mb-[8px] text-[var(--on-surface)]">
              {reason.title}
            </h4>
            <p className="text-[14px] font-[family-name:var(--font-inter)] text-[var(--on-surface-variant)]">
              {reason.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
