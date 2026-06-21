import { Card } from "@/components/ui/Card";

export function PrivacyContent() {
  return (
    <section className="max-w-[896px] mx-auto px-[24px] md:px-[40px]">
      <Card hover={false} className="p-[32px] md:p-[48px]">
        {/* Last Updated */}
        <div className="mb-[48px] border-b border-[var(--outline-variant)] pb-[24px]">
          <p className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--on-surface-variant)]">
            Last Updated: October 24, 2024
          </p>
        </div>

        <article className="space-y-[32px] text-[var(--on-surface-variant)]">
          {/* Section 1: Overview */}
          <section>
            <h2 className="text-[32px] font-[family-name:var(--font-sora)] font-semibold leading-[1.3] text-[var(--on-surface)] mb-[16px]">
              1. Overview
            </h2>
            <p className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.6]">
              At Aetheric Digital, we understand that privacy is paramount in the digital age. This Privacy Policy describes how we collect, use, and share information in connection with your use of our services and website. We are committed to transparency and ensuring that your data is protected through high-performance security measures.
            </p>
          </section>

          {/* Section 2: Data We Collect */}
          <section>
            <h3 className="text-[24px] font-[family-name:var(--font-sora)] font-semibold leading-[1.4] text-[var(--on-surface)] mb-[16px]">
              2. Data We Collect
            </h3>
            <p className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.6] mb-[16px]">
              We collect information to provide better services to all our users. The types of information we collect include:
            </p>
            <ul className="list-none space-y-[16px]">
              <li className="flex items-start gap-[16px]">
                <span className="material-symbols-outlined text-[var(--primary)] mt-[4px] text-[20px]">
                  check_circle
                </span>
                <span className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.6]">
                  <strong className="text-[var(--on-surface)]">Direct Identification:</strong> Name, email address, and professional affiliation provided during consultation.
                </span>
              </li>
              <li className="flex items-start gap-[16px]">
                <span className="material-symbols-outlined text-[var(--primary)] mt-[4px] text-[20px]">
                  check_circle
                </span>
                <span className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.6]">
                  <strong className="text-[var(--on-surface)]">Technical Telemetry:</strong> IP addresses, browser types, and interaction logs with our digital interfaces.
                </span>
              </li>
              <li className="flex items-start gap-[16px]">
                <span className="material-symbols-outlined text-[var(--primary)] mt-[4px] text-[20px]">
                  check_circle
                </span>
                <span className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.6]">
                  <strong className="text-[var(--on-surface)]">Project Metadata:</strong> Information necessary to execute high-fidelity digital craftsmanship for your specific business needs.
                </span>
              </li>
            </ul>
          </section>

          {/* Decorative Divider */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-[var(--outline-variant)] to-transparent opacity-30" />

          {/* Section 3: How We Use Information */}
          <section>
            <h2 className="text-[32px] font-[family-name:var(--font-sora)] font-semibold leading-[1.3] text-[var(--on-surface)] mb-[16px]">
              3. How We Use Information
            </h2>
            <p className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.6] mb-[16px]">
              We leverage your data to engineer superior digital experiences. Specifically, we use it to:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
              <div className="p-[16px] rounded-[8px] bg-[var(--surface-container-high)] border border-[var(--outline-variant)]">
                <h4 className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--primary)] mb-[4px]">
                  Optimization
                </h4>
                <p className="text-[14px] font-[family-name:var(--font-inter)] leading-[1.5]">
                  To analyze and improve our interface performance and user journey flows.
                </p>
              </div>
              <div className="p-[16px] rounded-[8px] bg-[var(--surface-container-high)] border border-[var(--outline-variant)]">
                <h4 className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--primary)] mb-[4px]">
                  Communication
                </h4>
                <p className="text-[14px] font-[family-name:var(--font-inter)] leading-[1.5]">
                  To provide updates on project status and essential service announcements.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: Security Infrastructure */}
          <section>
            <h2 className="text-[32px] font-[family-name:var(--font-sora)] font-semibold leading-[1.3] text-[var(--on-surface)] mb-[16px]">
              4. Security Infrastructure
            </h2>
            <p className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.6]">
              Security is not a feature; it is the core of our digital craftsmanship. We implement multi-layered encryption, rigorous access controls, and regular vulnerability assessments to ensure your data remains within our secure "Glass" ecosystem. All data at rest is encrypted using AES-256 standards.
            </p>
          </section>

          {/* Section 5: Your Digital Rights */}
          <section>
            <h2 className="text-[32px] font-[family-name:var(--font-sora)] font-semibold leading-[1.3] text-[var(--on-surface)] mb-[16px]">
              5. Your Digital Rights
            </h2>
            <p className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.6] mb-[16px]">
              Under global data protection regulations, you maintain full control over your digital footprint. You have the right to:
            </p>
            <div className="space-y-[8px]">
              <div className="group flex items-center justify-between p-[16px] rounded-[8px] border border-[var(--outline-variant)] hover:border-[rgba(184,195,255,0.4)] transition-colors">
                <span className="text-[16px] font-[family-name:var(--font-inter)]">
                  Request access to your data profile
                </span>
                <span className="material-symbols-outlined text-[var(--on-surface-variant)] transition-transform group-hover:translate-x-[4px]">
                  arrow_forward
                </span>
              </div>
              <div className="group flex items-center justify-between p-[16px] rounded-[8px] border border-[var(--outline-variant)] hover:border-[rgba(184,195,255,0.4)] transition-colors">
                <span className="text-[16px] font-[family-name:var(--font-inter)]">
                  Rectify or update incomplete information
                </span>
                <span className="material-symbols-outlined text-[var(--on-surface-variant)] transition-transform group-hover:translate-x-[4px]">
                  arrow_forward
                </span>
              </div>
              <div className="group flex items-center justify-between p-[16px] rounded-[8px] border border-[var(--outline-variant)] hover:border-[rgba(184,195,255,0.4)] transition-colors">
                <span className="text-[16px] font-[family-name:var(--font-inter)]">
                  Request full deletion from our systems
                </span>
                <span className="material-symbols-outlined text-[var(--on-surface-variant)] transition-transform group-hover:translate-x-[4px]">
                  arrow_forward
                </span>
              </div>
            </div>
          </section>

          {/* Questions Callout */}
          <section className="bg-[var(--surface-container)] p-[32px] rounded-[16px] border-l-[4px] border-[var(--primary)]">
            <h2 className="text-[24px] font-[family-name:var(--font-sora)] font-semibold leading-[1.4] text-[var(--on-surface)] mb-[8px]">
              Questions or Concerns?
            </h2>
            <p className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.6] mb-[24px]">
              If you have any questions about this Privacy Policy or our high-performance data practices, our legal team is ready to assist.
            </p>
            <a
              href="mailto:legal@aetheric.digital"
              className="inline-flex items-center gap-[8px] text-[var(--primary)] text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase hover:gap-[16px] transition-all"
            >
              Contact Legal Team{" "}
              <span className="material-symbols-outlined text-[16px]">mail</span>
            </a>
          </section>
        </article>
      </Card>
    </section>
  );
}
