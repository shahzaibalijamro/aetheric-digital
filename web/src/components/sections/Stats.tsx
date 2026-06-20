const stats = [
  { value: "500+", label: "Projects Completed" },
  { value: "120+", label: "Team Members" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "15+", label: "Years Experience" },
];

export function Stats() {
  return (
    <section className="py-[48px] max-w-[1320px] mx-auto px-[24px] md:px-[80px]">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-[32px] text-center">
        {stats.map((stat) => (
          <div key={stat.label}>
            <div className="text-[32px] font-[family-name:var(--font-sora)] font-bold text-[var(--primary)] mb-[4px]">
              {stat.value}
            </div>
            <div className="text-[14px] font-[family-name:var(--font-inter)] font-medium text-[var(--on-surface-variant)]">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
