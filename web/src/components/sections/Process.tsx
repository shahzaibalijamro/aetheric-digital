import { SectionHeader } from "@/components/ui/SectionHeader";

const steps = [
  {
    number: 1,
    title: "Research",
    description: "Deep dive into market trends and user needs.",
    highlighted: true,
  },
  {
    number: 2,
    title: "Strategy",
    description: "Defining technical stack and roadmap.",
    highlighted: false,
  },
  {
    number: 3,
    title: "Prototyping",
    description: "Rapid low and high fidelity wireframing.",
    highlighted: false,
  },
  {
    number: 4,
    title: "Development",
    description: "Clean, modular coding by expert engineers.",
    highlighted: false,
  },
  {
    number: 5,
    title: "Testing",
    description: "Rigorous QA and security auditing.",
    highlighted: false,
  },
  {
    number: 6,
    title: "Launch",
    description: "Deployment and post-launch support.",
    highlighted: false,
  },
];

export function Process() {
  return (
    <section id="process" className="py-[48px] bg-[rgba(13,28,45,0.5)]">
      <div className="max-w-[1320px] mx-auto px-[24px] md:px-[80px]">
        <SectionHeader
          label="OUR METHODOLOGY"
          title="Transparent Development Cycle"
          align="left"
        />
        <div className="relative">
          {/* <div className="hidden lg:block absolute top-1/2 left-0 w-full h-[1px] bg-[rgba(67,70,86,0.2)] -translate-y-1/2"></div> */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-[32px]">
            {steps.map((step) => (
              <div key={step.number} className="relative z-10 text-center lg:text-left">
                <div
                  className={`w-[48px] h-[48px] rounded-full flex items-center justify-center font-bold mb-[16px] mx-auto lg:mx-0 shadow-lg text-[16px] font-[family-name:var(--font-sora)] ${step.highlighted
                      ? "bg-gradient-to-r from-[#2e5bff] to-[#571bc1] text-white"
                      : "bg-[var(--surface-container-highest)] border border-[var(--primary)] text-[var(--primary)]"
                    }`}
                >
                  {step.number}
                </div>
                <h5 className="text-[var(--on-surface)] font-bold mb-[4px] text-[16px] font-[family-name:var(--font-sora)]">
                  {step.title}
                </h5>
                <p className="text-[14px] font-[family-name:var(--font-inter)] text-[var(--on-surface-variant)]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
