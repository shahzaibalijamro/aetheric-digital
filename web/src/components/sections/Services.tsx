import { Card } from "@/components/ui/Card";
import { SectionHeader } from "@/components/ui/SectionHeader";
import Link from "next/link";

const services = [
  {
    icon: "🎨",
    title: "UI/UX Design",
    description:
      "Immersive interfaces that prioritize user flow and brand identity through precision design.",
    color: "primary",
  },
  {
    icon: "💻",
    title: "Web Development",
    description:
      "High-performance, scalable web architectures built with modern frameworks and best practices.",
    color: "secondary",
  },
  {
    icon: "⚡",
    title: "Software Dev",
    description:
      "Custom enterprise software solutions designed to streamline complex business operations.",
    color: "primary",
  },
  {
    icon: "📱",
    title: "Mobile Apps",
    description:
      "Native and cross-platform mobile experiences that engage users on every screen.",
    color: "secondary",
  },
  {
    icon: "☁️",
    title: "Cloud Solutions",
    description:
      "Secure and elastic cloud infrastructure setups optimized for speed and reliability.",
    color: "primary",
  },
  {
    icon: "📈",
    title: "Digital Marketing",
    description:
      "Data-driven growth strategies that amplify your brand and drive measurable ROI.",
    color: "secondary",
  },
];

export function Services() {
  return (
    <section className="py-[48px] max-w-[1320px] mx-auto px-[24px] md:px-[80px]">
      <SectionHeader
        label="WHAT WE DO"
        title="Full-Spectrum Digital Services"
        subtitle="We combine technical excellence with strategic design to build products that define markets."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
        {services.map((service) => (
          <Card key={service.title} className="p-[32px] group">
            <div
              className={`w-[48px] h-[48px] rounded-[8px] flex items-center justify-center mb-[24px] ${
                service.color === "primary"
                  ? "bg-[rgba(46,91,255,0.1)]"
                  : "bg-[rgba(87,27,193,0.1)]"
              }`}
            >
              <span className="text-[24px]">{service.icon}</span>
            </div>
            <h3 className="text-[24px] font-[family-name:var(--font-sora)] font-semibold leading-[1.4] mb-[16px] text-[var(--on-surface)]">
              {service.title}
            </h3>
            <p className="text-[14px] font-[family-name:var(--font-inter)] leading-[1.5] text-[var(--on-surface-variant)] mb-[24px]">
              {service.description}
            </p>
            <Link
              href="/services"
              className="text-[var(--primary)] font-bold text-[14px] font-[family-name:var(--font-inter)] flex items-center gap-[8px] group-hover:gap-[16px] transition-all"
            >
              Learn More <span className="transition-transform group-hover:translate-x-[4px]">→</span>
            </Link>
          </Card>
        ))}
      </div>
    </section>
  );
}
