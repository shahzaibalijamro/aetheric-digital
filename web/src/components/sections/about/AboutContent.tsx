import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { FAQ } from "@/components/ui/FAQ";

const aboutLogos = ["Quantum Dynamics", "NexGen Labs", "Apex Systems", "Vortex Media", "Luminary Tech"];

const storyImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuA8QP6sKEO2LPtPnjUzU6xv34nzyoDficxI5DutTrQNA8_6ehUyC2_pqxwsiPxwN8D3emOStmeGQxAaQ-IWfX0V1gMxg7FVQTaOk5cN7bRng8aB_KkZ_ZrGfuw34qBgnmBbxBplShDlh0aFqqLmEkIucKfusC-xh9eel7f1CyjpZW7g4G9irYTDy68LpAkc6iKNp-MzICi9KjYUwWZgRWucwrfMWbZeXmc2XJKb9U5rlFntSc1EBWhgiiKIHajYHZeo8h_zt2W0uhQ";

const values = [
  { num: "01", title: "Precision", desc: "We believe in the beauty of details and mathematical correctness.", color: "primary" },
  { num: "02", title: "Transparency", desc: "Honest communication is the bedrock of our client relationships.", color: "secondary" },
  { num: "03", title: "Innovation", desc: "Constantly exploring the edge of what's possible in tech.", color: "primary" },
  { num: "04", title: "Speed", desc: "Optimized workflows delivering rapid results without compromise.", color: "secondary" },
  { num: "05", title: "Resilience", desc: "Scalable solutions built to withstand the digital evolution.", color: "primary" },
  { num: "06", title: "Craft", desc: "Treating every codebase and composition as a piece of art.", color: "secondary" },
];

const team = [
  { name: "Julian Thorne", role: "Chief Architect", color: "primary", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAd7sYaYa41ZLVv7aPy7vnFmELnPR4F-ESczMdjs7oVpEZ7W85QBq-UbPwTpR3dUyhk8BOAo9TvztxHMNJhgsO08Psof7ca83CCAWIVpDEOo7H6PSqxqSOglI0KcVbSvSYajPcmlrLlMw6-D1YNM5wPe-20oxLRHqfr4IVv4I0KYbWnvH4Yaon3UxAWWVEOO8AEEA0H2yRBMyrgPcNjP2HaUzCCno_Bc1WcEFLE2u258mMXbXdmyuK5SLKlsg8_8d-HRt_h6th_lSY" },
  { name: "Elena Vance", role: "Design Director", color: "secondary", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDdnileyMXYZWsjSxc4cqhOLoqbUeonvrckccSBDSy72fFoiaOvPby34Az58asIx6W5x2vYjG7fy5stRU_VktPRweUPplQ-wMBmdLSYX5Ks8wH5Wp95r-wvMQsdrY8v0NITBgBU6L5L9TWxmMNz2tFvDxSv-4tcQIevo1Muv_oapPnbAnB4vszxkVVz6FgEnQ18R9nyJuftpH4Bfxyu5HO4ECJ3opxpJtTr2eijX3fSnmBecW80jnccfY_mFwnkQGJTovC9BAEHgqs" },
  { name: "Marcus Chen", role: "Engineering Lead", color: "primary", img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFJ1ta35n_nnGSU1ff3GJU3iQcicpin9joq2xSpXhQCe7Ksfw5annbnBRUadxeq94f-QfUOiQsvyyVv6FJBnFdWL7uvliqcYebsdjT8T3vk29QpCpUUec2TcArimRGjR2bgu1VlzsaaEke0HPQ5hYzkGjJXVtnSjo3-Lq9RkqgpB54HscmOeavwVQfQtH6G9ZrTzXF2cibD8fa8m6sLhMSw_REE1mcg_3CywoHlmllGLxG6dTYz6MlS6_mUPFxEFs52ujVHJkurY0" },
];

const steps = [
  { step: "01", title: "Discovery", desc: "Deep immersion into your brand identity and business objectives.", color: "primary" },
  { step: "02", title: "Strategy", desc: "Defining the technical and creative roadmap for the journey ahead.", color: "secondary" },
  { step: "03", title: "Architecture", desc: "Crafting robust, scalable structures before a single pixel is placed.", color: "primary" },
  { step: "04", title: "Visual Design", desc: "High-fidelity interfaces that embody your brand's digital soul.", color: "secondary" },
  { step: "05", title: "Development", desc: "Clean, semantic, and high-performance engineering in action.", color: "primary" },
  { step: "06", title: "Optimization", desc: "Tuning for performance, SEO, and global accessibility standards.", color: "secondary" },
  { step: "07", title: "QA & Testing", desc: "Rigorous stress-testing across all devices and environments.", color: "primary" },
  { step: "08", title: "Deployment", desc: "Smooth execution and launch into the global digital ecosystem.", color: "secondary" },
];

const aboutFaqs = [
  { q: "How long does a typical project take?", a: "Projects typically span 8 to 14 weeks depending on complexity, ensuring enough time for deep research and high-fidelity craftsmanship." },
  { q: "What is your tech stack of choice?", a: "We specialize in modern architectures including Next.js, TypeScript, and high-performance headless CMS solutions like Sanity and Contentful." },
  { q: "Do you offer post-launch support?", a: 'Yes, we provide "Continuity Packages" that include performance monitoring, regular updates, and strategic iterative improvements.' },
];

export function AboutContent() {
  return (
    <>
      <TrustedBy logos={aboutLogos} />

      {/* Our Story Bento */}
      <section className="max-w-[1320px] mx-auto px-[24px] md:px-[80px] py-[48px]">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-[24px]">
          <Card hover={false} className="md:col-span-8 p-[32px] flex flex-col justify-end min-h-[400px] relative overflow-hidden group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={storyImage}
              alt="Studio Space"
              className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="relative z-10">
              <span className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--primary)] mb-[16px] block">
                Our Origins
              </span>
              <h2 className="text-[32px] font-[family-name:var(--font-sora)] font-semibold leading-[1.3] text-[var(--on-surface)] mb-[16px]">
                Crafting a Digital Legacy
              </h2>
              <p className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.6] text-[var(--on-surface-variant)] max-w-[576px]">
                Founded in 2018, Aetheric Digital emerged from a collective desire to merge high-art aesthetics with engineering precision. We saw a gap between agencies that looked good and those that performed — so we built a bridge.
              </p>
            </div>
          </Card>

          <Card hover={false} className="md:col-span-4 p-[32px] flex flex-col justify-center">
            <div className="mb-[24px]">
              <span className="material-symbols-outlined text-[var(--primary)] text-[36px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                speed
              </span>
            </div>
            <h3 className="text-[24px] font-[family-name:var(--font-sora)] font-semibold leading-[1.4] text-[var(--on-surface)] mb-[8px]">
              The Precision Era
            </h3>
            <p className="text-[14px] font-[family-name:var(--font-inter)] leading-[1.5] text-[var(--on-surface-variant)]">
              Our philosophy is simple: Every pixel must serve a purpose. Every line of code must be optimized for speed and resilience.
            </p>
          </Card>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-[48px] bg-[var(--surface-container-low)]">
        <div className="max-w-[1320px] mx-auto px-[24px] md:px-[80px]">
          <div className="text-center mb-[48px]">
            <h2 className="text-[32px] font-[family-name:var(--font-sora)] font-semibold leading-[1.3] text-[var(--on-surface)] mb-[8px]">
              Driven by Principles
            </h2>
            <p className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.5] text-[var(--on-surface-variant)]">
              The pillars that define every project we touch.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[16px]">
            {values.map((v) => (
              <div
                key={v.num}
                className={`p-[24px] rounded-[16px] bg-[rgba(15,23,42,0.6)] backdrop-blur-[12px] border border-[var(--outline-variant)] border-l-[4px] group hover:border-[rgba(184,195,255,0.3)] transition-colors ${
                  v.color === "primary" ? "border-l-[var(--primary)]" : "border-l-[var(--secondary)]"
                }`}
              >
                <div className="text-[24px] font-[family-name:var(--font-sora)] font-semibold text-[var(--on-surface)] mb-[4px]">
                  {v.num}. {v.title}
                </div>
                <p className="text-[14px] font-[family-name:var(--font-inter)] leading-[1.5] text-[var(--on-surface-variant)]">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="max-w-[1320px] mx-auto px-[24px] md:px-[80px] py-[48px]">
        <div className="flex flex-col md:flex-row justify-between items-end mb-[48px] gap-[24px]">
          <div className="max-w-[672px]">
            <h2 className="text-[32px] font-[family-name:var(--font-sora)] font-semibold leading-[1.3] text-[var(--on-surface)] mb-[8px]">
              The Minds Behind the Machine
            </h2>
            <p className="text-[16px] md:text-[18px] font-[family-name:var(--font-inter)] leading-[1.6] text-[var(--on-surface-variant)]">
              A multidisciplinary team of designers, engineers, and strategists.
            </p>
          </div>
          <Button variant="ghost" size="sm">
            View All Careers
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[32px]">
          {team.map((member) => (
            <div key={member.name} className="group">
              <div className="aspect-[4/5] rounded-[16px] mb-[16px] overflow-hidden relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={member.img}
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)] to-transparent opacity-60" />
              </div>
              <h4 className="text-[24px] font-[family-name:var(--font-sora)] font-semibold leading-[1.4] text-[var(--on-surface)]">
                {member.name}
              </h4>
              <p className={`text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase ${
                member.color === "primary" ? "text-[var(--primary)]" : "text-[var(--secondary)]"
              }`}>
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Methodology Timeline */}
      <section className="py-[48px] bg-[var(--surface-container)]">
        <div className="max-w-[1320px] mx-auto px-[24px] md:px-[80px]">
          <div className="text-center mb-[48px]">
            <span className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--secondary)] mb-[16px] block">
              The Blueprint
            </span>
            <h2 className="text-[32px] font-[family-name:var(--font-sora)] font-semibold leading-[1.3] text-[var(--on-surface)]">
              Our 8-Step Methodology
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[24px]">
            {steps.map((s) => (
              <div key={s.step} className="relative pl-[24px] border-l border-[var(--outline-variant)] pb-[24px]">
                <div
                  className={`absolute -left-[5px] top-0 w-[9px] h-[9px] rounded-full shadow-[0_0_10px_rgba(46,91,255,0.8)] ${
                    s.color === "primary" ? "bg-[var(--primary)]" : "bg-[var(--secondary)]"
                  }`}
                />
                <span className={`text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase block mb-[4px] ${
                  s.color === "primary" ? "text-[var(--primary)]" : "text-[var(--secondary)]"
                }`}>
                  Step {s.step}
                </span>
                <h4 className="text-[24px] font-[family-name:var(--font-sora)] font-semibold leading-[1.4] text-[var(--on-surface)] mb-[8px]">
                  {s.title}
                </h4>
                <p className="text-[14px] font-[family-name:var(--font-inter)] leading-[1.5] text-[var(--on-surface-variant)]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FAQ heading="Frequently Asked Questions" items={aboutFaqs} />
    </>
  );
}
