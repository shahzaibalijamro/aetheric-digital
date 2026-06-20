"use client";

import { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import Link from "next/link";

const categories = ["All", "Cloud", "Web", "Mobile", "Software", "AI"];

const caseStudies = [
  {
    category: "Cloud Infrastructure",
    tag: "Cloud",
    title: "Lumina Finance: Global Migration",
    metric: "45% Higher Activation",
    metricColor: "primary",
    description:
      "We orchestrated a zero-downtime transition of Lumina's legacy banking core to a resilient AWS microservices architecture.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA-lGD64TDD70w79YOQqOstZwmJeViJIxv9rg5OnNaX7_xZtuvmft99qU_1cSXcxszEARmUWaO_iM8dNjEOYdFltiZPj9a9vzB1YNPUDu7Qu-g-y9HCtDKcnE7CH8dRFBlpOYEQOfaLBFRavhNY8aONk1pHYHnHZVh5_dm-xvffPU4vo5iX9DC8N2gixYxjXx3Req0obvECNnMJXiCJtFULFNqSd3EAZY4ggJq2lCHRHs-i9Plt6nLGOHrNCcZ4D2EejEEHVEocdFs",
  },
  {
    category: "E-Commerce & UX",
    tag: "Web",
    title: "Zenith: Redefining the Checkout",
    metric: "32% Conversion Lift",
    metricColor: "secondary",
    description:
      "By restructuring the information architecture and implementing a 'one-tap' checkout flow, Zenith saw a dramatic decrease in cart abandonment.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBvM_1d1EJLzdVRHyzO030O2Z5JEzVTo5KTS8NvU0vNdIFwRdj1KPhd6zfvqcseDA1pFwxkw5xo24FbtYs8EJo1X1Vhl6V_s1i29ywZci-Un9G5arNOQUDH6oUOgdmJptTaopTP7c0VL5BHWrg4td6H8hxUYjWuEFsTlBFvjKWE3ESSBmEl81GG9rwfeYYU_357z0W9Ux0z-l2wSzrzvy4tyLCaXOHwisChyVLSBAxjnG-HGnfjpuhHsQYZeJYv0aL1OePDhJSvHno",
  },
  {
    category: "Enterprise SaaS",
    tag: "Software",
    title: "Nexus Core: Supply Chain Visibility",
    metric: "#1 Top Rated Enterprise UX",
    metricColor: "primary",
    description:
      "We built a unified dashboard experience for Nexus Core that visualizes global supply chains in real-time.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMVpV3n0EDllExOH6DLezarysGdhpnLduL4JAEycH0cJ9EXx9j40DAfeWs188ZQwVLxkHNfdtMd5S6jPXkzKdLjTKM9On3RVsVxOqHnJmxDCApA2qrFx9HGU2jRer_5j87KuJ8I90kUKAGz_Bc3oR1ldTjjuaFwCyaI4Z9FcVQsIS4CfqEKTIn5ohUaPcxsoPvD-d7ip05zxOHPeLNOXQtWS8ldgIeRvlX_eXVNtd3PcVU9ehddEuNdqeaHdJsclDxuPRyri_B4NU",
  },
  {
    category: "E-Commerce",
    tag: "Mobile",
    title: "Vantage Retail: Modernization",
    metric: "45% Increase in Mobile Conversions",
    metricColor: "primary",
    description:
      "We overhauled Vantage's mobile shopping experience, implementing a headless commerce architecture.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCDLMcTWwxvj370PMXjubZKTUj3uKSPFSMcRYqRjk1fL5RyOfAgPrATmYhdE7N_i93nw8dlqWGe46v3YJ_Fldav3-7XuwfqVGUC6rsLrO6ptOQupUUiWAlnWKjrSfyly7C5DWInVgEd0SQzyz3b0kns7u7Bb6dlNl7QUIAgphDl9JkMQwnLogPVvVMvrpBlohy6SDkaIXi6PQEeoyZULQv_E63naTPbgKVpibQgLXegJlOLy-MrTYfLfmF07zzJCxv-oQPeJx4LB8w",
  },
  {
    category: "Healthcare Tech",
    tag: "Cloud",
    title: "Aether Health: Patient Portal",
    metric: "Zero-Downtime Data Migration",
    metricColor: "secondary",
    description:
      "A complex migration of sensitive patient records to a secure, encrypted cloud environment.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAHiWt75slSPjjPOxg8H9Y9xfYjTHaUITwppGFI4ikc3tqazQvYWOcjNw_XvUpjhqz4PtiAwMUy1zvMDuRW7LdSQgvDBoheFHr-QqYskdtCA04pScQh6SwnzfePwiRCjD-a7PUpum9g4lZJdp9MnvacZLuBzEbYV91fbkyPeJ9yQfQ6Pq0UuonQct3ZLYrasQ5C9_50KZFJiTvoFld31T_7O8dhh6Pb9pzb1q0kWJLlQKanrot6DOZFCXS3B-Jk4XCU9upFT1h3KWg",
  },
  {
    category: "Artificial Intelligence",
    tag: "AI",
    title: "NexGen Labs: AI Dashboard",
    metric: "60% Faster Data Processing",
    metricColor: "primary",
    description:
      "We developed a custom AI engine and visualization layer for NexGen Labs, enabling real-time processing.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuA3n5M5QxtnnY3iAGdYTiDA_fIltpDvCJTeyRybPuOsrLQUcRh1a_BJKxD1KWb_ss2LDGkjd8rFzlxdqUltBNfxAYX9sgpwMTvaA6tZNx3qwhDC6mtrsSXO5eY9CdVBLjmtDd1WwUnuOt3fMVEgJ6fNhfvyfIXMBF_el0I5Y6Ipr2LeJWtyzcPpqUtmglvNLhQNNeclVbzDsxFBHXMNMpvRWSsRstcPKP2ElR4hn7VizBxgaLMMS15QXAT6_W2qE0T2orB8UysAOhE",
  },
];

export function PortfolioContent() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? caseStudies
      : caseStudies.filter((cs) => cs.tag === activeFilter);

  return (
    <section className="py-[48px] max-w-[1320px] mx-auto px-[24px] md:px-[80px]">
      <SectionHeader
        label="Our Work"
        title="Featured Case Studies"
        align="left"
      />

      {/* Filter Chips */}
      <div className="flex flex-wrap gap-[8px] mb-[48px]">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`px-[24px] py-[8px] rounded-full text-[14px] font-[family-name:var(--font-inter)] font-bold transition-all ${activeFilter === cat
                ? "bg-[var(--primary)] text-[var(--on-primary)]"
                : "bg-[var(--surface-container-high)] text-[var(--on-surface-variant)] hover:text-[var(--primary)]"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Case Studies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[32px]">
        {filtered.map((cs) => {
          const isPrimary = cs.metricColor === "primary";
          const accentColor = isPrimary
            ? "var(--primary)"
            : "var(--secondary)";

          return (
            <div key={cs.title} className="group cursor-pointer">
              <div className="relative h-[500px] rounded-[16px] overflow-hidden border border-[rgba(67,70,86,0.1)] bg-[rgba(15,23,42,0.6)] backdrop-blur-[12px] hover:border-[rgba(184,195,255,0.3)] transition-all duration-300">
                {cs.image && (
                  <img
                    alt={cs.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    src={cs.image}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-[var(--background)]/60 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />
                <div className="absolute inset-0 p-[32px] flex flex-col justify-end">
                  <span
                    className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase mb-[8px] block transform translate-y-[16px] group-hover:translate-y-0 transition-transform duration-300"
                    style={{ color: accentColor }}
                  >
                    {cs.category}
                  </span>
                  <h2 className="text-[24px] font-[family-name:var(--font-sora)] font-semibold leading-[1.4] text-[var(--on-surface)] mb-[16px]">
                    {cs.title}
                  </h2>
                  <div className="max-h-0 opacity-0 group-hover:max-h-[300px] group-hover:opacity-100 transition-all duration-500 overflow-hidden">
                    <div
                      className="inline-block px-[12px] py-[4px] rounded-full text-[14px] font-[family-name:var(--font-inter)] font-bold mb-[16px]"
                      style={{
                        backgroundColor: isPrimary
                          ? "rgba(46,91,255,0.1)"
                          : "rgba(208,188,255,0.1)",
                        border: `1px solid ${isPrimary ? "rgba(184,195,255,0.2)" : "rgba(208,188,255,0.2)"}`,
                        color: accentColor,
                      }}
                    >
                      {cs.metric}
                    </div>
                    <p className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.5] text-[var(--on-surface-variant)] mb-[24px]">
                      {cs.description}
                    </p>
                    <Link
                      href="#"
                      className="flex items-center gap-[8px] font-[family-name:var(--font-inter)] font-bold text-[14px] hover:gap-[16px] transition-all"
                      style={{ color: accentColor }}
                    >
                      Read Case Study
                      <span className="material-symbols-outlined text-[16px]">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center gap-[16px] mt-[48px]">
        <button className="w-[48px] h-[48px] flex items-center justify-center rounded-[8px] border border-[rgba(67,70,86,0.2)] text-[var(--on-surface-variant)] hover:text-[var(--primary)] hover:border-[var(--primary)] transition-all active:scale-95">
          <span className="material-symbols-outlined">chevron_left</span>
        </button>
        <div className="flex items-center gap-[8px]">
          <button className="w-[48px] h-[48px] flex items-center justify-center rounded-[8px] bg-[var(--primary)] text-[var(--on-primary)] font-bold shadow-sm">
            1
          </button>
          <button className="w-[48px] h-[48px] flex items-center justify-center rounded-[8px] text-[var(--on-surface-variant)] hover:text-[var(--primary)] transition-colors">
            2
          </button>
          <button className="w-[48px] h-[48px] flex items-center justify-center rounded-[8px] text-[var(--on-surface-variant)] hover:text-[var(--primary)] transition-colors">
            3
          </button>
        </div>
        <button className="w-[48px] h-[48px] flex items-center justify-center rounded-[8px] border border-[rgba(67,70,86,0.2)] text-[var(--on-surface-variant)] hover:text-[var(--primary)] hover:border-[var(--primary)] transition-all active:scale-95">
          <span className="material-symbols-outlined">chevron_right</span>
        </button>
      </div>
    </section>
  );
}
