import { Card } from "@/components/ui/Card";

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "CTO, CloudScale",
    quote:
      "Aetheric didn't just build our app; they redefined our entire digital strategy. Their attention to detail in the UI is unmatched.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAUGUbCrF5Q60JGllkJkKQZtZC14J1D1GrN79obKtKGnWr3Gv4gtcGgKzkykzfKvzQzrP4HJuW9pFgtfly-yolZA9ayG4SK77U5KVF_TQpAI4_lHXPKTXwluFzv3MpxqkfDuarqSHx_Nl05hU8oRkNm-FRh4JmHx9Zo3qeq6JvSY4xAKwNO3_RmCcu-Qe38RALRF7rQQI6ID9A8MpbGxYeKBFeSpzHDIVcNn5Ugd2VDdocHghBAe-mU9Nv3QbFwOQ3oNFlO82wTISQ",
  },
  {
    name: "Marcus Thorne",
    role: "Founder, FinPeak",
    quote:
      "The speed of delivery without sacrificing quality was impressive. They are true partners in every sense of the word.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDmC7tSLp6UmDAId6v05izKRLG1jU16bxstEAF2kL0R6DC2BVnBR4jww8Cq7P3jP-Ss4rxRfqWJmEtfCMBi9YptzFUYlEdDKSy2A1Kj68BtKc_vRcrBFte21VvF2FUZCa4opC-3tx6CCilukgtnUSLfwRG1dc3tWL3J18I1vRI_vniu04NjsFePViZG2GGCRl4RSHNaxmuCHFAv0VnPZX0QP0litmq8HRHz3CsgFyBIOpHi4G13KntB6ir4fvm70yT9f4iXfh7I1u8",
  },
  {
    name: "Elena Rossi",
    role: "VP Product, NovaTech",
    quote:
      "Working with Aetheric felt like having an extension of our own product team. Their iterative approach saved us months of development time.",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDmC7tSLp6UmDAId6v05izKRLG1jU16bxstEAF2kL0R6DC2BVnBR4jww8Cq7P3jP-Ss4rxRfqWJmEtfCMBi9YptzFUYlEdDKSy2A1Kj68BtKc_vRcrBFte21VvF2FUZCa4opC-3tx6CCilukgtnUSLfwRG1dc3tWL3J18I1vRI_vniu04NjsFePViZG2GGCRl4RSHNaxmuCHFAv0VnPZX0QP0litmq8HRHz3CsgFyBIOpHi4G13KntB6ir4fvm70yT9f4iXfh7I1u8",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-[48px] bg-[var(--surface-dim)]">
      <div className="max-w-[1320px] mx-auto px-[24px] md:px-[40px]">
        <div className="text-center mb-[48px]">
          <h2 className="text-[32px] md:text-[40px] font-[family-name:var(--font-sora)] font-bold leading-[1.2] text-[var(--on-surface)]">
            Client Voices
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[32px]">
          {testimonials.map((t, i) => (
            <Card key={t.name} className={`p-[32px] ${i === 1 ? "border-[var(--primary)]/40" : ""}`}>
              <div className="flex items-center gap-[16px] mb-[24px]">
                <img
                  className="w-[48px] h-[48px] rounded-full border border-[rgba(184,195,255,0.3)] object-cover"
                  src={t.image}
                  alt={t.name}
                />
                <div>
                  <div className="text-[var(--on-surface)] font-bold text-[16px] font-[family-name:var(--font-inter)]">
                    {t.name}
                  </div>
                  <div className="text-[var(--on-surface-variant)] text-[14px] font-[family-name:var(--font-inter)]">
                    {t.role}
                  </div>
                </div>
              </div>
              <p className="text-[var(--on-surface-variant)] italic text-[16px] font-[family-name:var(--font-inter)] leading-[1.5]">
                &ldquo;{t.quote}&rdquo;
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
