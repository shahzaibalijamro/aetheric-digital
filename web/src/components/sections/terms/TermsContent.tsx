import { Card } from "@/components/ui/Card";

export function TermsContent() {
  return (
    <>
      <section className="max-w-[896px] mx-auto px-[24px] md:px-[80px]">
        <Card hover={false} className="p-[32px] space-y-[48px]">
          {/* Section 01 */}
          <div className="space-y-[16px]">
            <div className="flex items-center gap-[16px]">
              <span className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--primary)] py-[4px] px-[8px] bg-[rgba(46,91,255,0.1)] rounded-[8px]">
                01
              </span>
              <h2 className="text-[24px] font-[family-name:var(--font-sora)] font-semibold leading-[1.4] text-[var(--on-surface)]">
                Digital Service Standards
              </h2>
            </div>
            <p className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.6] text-[var(--on-surface-variant)]">
              Aetheric Digital provides high-performance digital craftsmanship. By engaging our services, you acknowledge that our methodology is built upon precision and speed. We reserve the right to modify technical stacks to ensure the highest fidelity of the final deliverable, provided such changes do not diminish the agreed-upon scope of work.
            </p>
            <ul className="space-y-[8px] text-[16px] font-[family-name:var(--font-inter)] leading-[1.6] text-[var(--on-surface-variant)] pl-[32px] list-disc">
              <li>Custom UI/UX Architecture</li>
              <li>High-Performance Web Integration</li>
              <li>Scalable Technical Infrastructure</li>
            </ul>
          </div>

          {/* Section 02 */}
          <div className="space-y-[16px]">
            <div className="flex items-center gap-[16px]">
              <span className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--primary)] py-[4px] px-[8px] bg-[rgba(46,91,255,0.1)] rounded-[8px]">
                02
              </span>
              <h2 className="text-[24px] font-[family-name:var(--font-sora)] font-semibold leading-[1.4] text-[var(--on-surface)]">
                Intellectual Property &amp; Licensing
              </h2>
            </div>
            <p className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.6] text-[var(--on-surface-variant)]">
              Upon full payment, the client retains ownership of the specific final visual assets and localized codebases created for their project. Aetheric Digital retains ownership of the underlying proprietary frameworks, logic patterns, and design systems used to facilitate the creation of the work.
            </p>
          </div>

          {/* Section 03 */}
          <div className="space-y-[16px]">
            <div className="flex items-center gap-[16px]">
              <span className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--primary)] py-[4px] px-[8px] bg-[rgba(46,91,255,0.1)] rounded-[8px]">
                03
              </span>
              <h2 className="text-[24px] font-[family-name:var(--font-sora)] font-semibold leading-[1.4] text-[var(--on-surface)]">
                Engagement Obligations
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px] pt-[8px]">
              <div className="p-[16px] bg-[var(--surface-container)] rounded-[8px] border border-[var(--outline-variant)]">
                <h3 className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--on-surface)] mb-[8px]">
                  Client Inputs
                </h3>
                <p className="text-[14px] font-[family-name:var(--font-inter)] leading-[1.5] text-[var(--on-surface-variant)]">
                  Timely delivery of brand assets and feedback is critical for maintaining project velocity.
                </p>
              </div>
              <div className="p-[16px] bg-[var(--surface-container)] rounded-[8px] border border-[var(--outline-variant)]">
                <h3 className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--on-surface)] mb-[8px]">
                  Performance Benchmarks
                </h3>
                <p className="text-[14px] font-[family-name:var(--font-inter)] leading-[1.5] text-[var(--on-surface-variant)]">
                  All projects are subject to rigorous QA testing against modern industry standards.
                </p>
              </div>
            </div>
          </div>

          {/* Section 04 */}
          <div className="space-y-[16px]">
            <div className="flex items-center gap-[16px]">
              <span className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--primary)] py-[4px] px-[8px] bg-[rgba(46,91,255,0.1)] rounded-[8px]">
                04
              </span>
              <h2 className="text-[24px] font-[family-name:var(--font-sora)] font-semibold leading-[1.4] text-[var(--on-surface)]">
                Payment &amp; Retainers
              </h2>
            </div>
            <p className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.6] text-[var(--on-surface-variant)]">
              Engagement begins upon receipt of the initial deposit. Subsequent milestones are invoiced upon completion. Failure to meet payment schedules may result in a temporary suspension of digital maintenance and deployment access.
            </p>
          </div>

          {/* Section 05 */}
          <div className="space-y-[16px]">
            <div className="flex items-center gap-[16px]">
              <span className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--primary)] py-[4px] px-[8px] bg-[rgba(46,91,255,0.1)] rounded-[8px]">
                05
              </span>
              <h2 className="text-[24px] font-[family-name:var(--font-sora)] font-semibold leading-[1.4] text-[var(--on-surface)]">
                Liability &amp; Governance
              </h2>
            </div>
            <p className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.6] text-[var(--on-surface-variant)]">
              Aetheric Digital is not liable for third-party service outages or data breaches resulting from external platform vulnerabilities. Our liability is limited to the total amount paid for the specific service phase in question.
            </p>
          </div>
        </Card>

        {/* Last Updated */}
        <div className="mt-[32px] text-center">
          <p className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--outline)]">
            Last updated: October 24, 2024
          </p>
        </div>
      </section>
    </>
  );
}
