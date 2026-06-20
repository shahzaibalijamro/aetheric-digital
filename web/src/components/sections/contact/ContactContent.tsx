import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { FAQ } from "@/components/ui/FAQ";

const contactLogos = ["VANTAGE", "LUMINA", "AETHER", "NEXUS", "ORBITAL"];

const contactFaqs = [
  {
    q: "How quickly can we start?",
    a: "Typical onboarding for high-fidelity projects takes 1-2 weeks from the initial discovery call to project kickoff.",
    open: true,
  },
  {
    q: "Do you work with startups?",
    a: "Yes, we partner with venture-backed startups that value premium craftsmanship and scalable digital infrastructure.",
  },
  {
    q: "What is your typical budget range?",
    a: "As a premium boutique agency, our engagements typically begin at $25,000 for specialized digital products and brand transformations.",
  },
];

export function ContactContent() {
  return (
    <>
      <TrustedBy logos={contactLogos} />

      <section className="max-w-[1320px] mx-auto px-[24px] md:px-[80px] py-[48px] grid grid-cols-1 md:grid-cols-3 gap-[32px]">
        <Card hover={false} className="p-[32px] group">
          <div className="w-[48px] h-[48px] rounded-[8px] bg-[rgba(46,91,255,0.2)] flex items-center justify-center mb-[24px] group-hover:bg-[rgba(46,91,255,0.4)] transition-colors">
            <span className="material-symbols-outlined text-[var(--primary)] text-[24px]">mail</span>
          </div>
          <h3 className="text-[24px] font-[family-name:var(--font-sora)] font-semibold leading-[1.4] text-[var(--on-surface)] mb-[8px]">Email Us</h3>
          <p className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.5] text-[var(--on-surface-variant)] mb-[24px]">Direct inquiry for our digital craftsmen.</p>
          <a href="mailto:hello@aetheric.digital" className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--primary)] hover:underline">hello@aetheric.digital</a>
        </Card>
        <Card hover={false} className="p-[32px] group">
          <div className="w-[48px] h-[48px] rounded-[8px] bg-[rgba(46,91,255,0.2)] flex items-center justify-center mb-[24px] group-hover:bg-[rgba(46,91,255,0.4)] transition-colors">
            <span className="material-symbols-outlined text-[var(--primary)] text-[24px]">phone_iphone</span>
          </div>
          <h3 className="text-[24px] font-[family-name:var(--font-sora)] font-semibold leading-[1.4] text-[var(--on-surface)] mb-[8px]">Call Us</h3>
          <p className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.5] text-[var(--on-surface-variant)] mb-[24px]">Available Mon-Fri, 9am - 6pm EST.</p>
          <a href="tel:+1800AETHERIC" className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--primary)] hover:underline">+1 (800) AETHERIC</a>
        </Card>
        <Card hover={false} className="p-[32px] group">
          <div className="w-[48px] h-[48px] rounded-[8px] bg-[rgba(46,91,255,0.2)] flex items-center justify-center mb-[24px] group-hover:bg-[rgba(46,91,255,0.4)] transition-colors">
            <span className="material-symbols-outlined text-[var(--primary)] text-[24px]">location_on</span>
          </div>
          <h3 className="text-[24px] font-[family-name:var(--font-sora)] font-semibold leading-[1.4] text-[var(--on-surface)] mb-[8px]">Main Office</h3>
          <p className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.5] text-[var(--on-surface-variant)] mb-[24px]">Visit our creative hub in Manhattan.</p>
          <p className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--primary)]">5TH AVE, NEW YORK, NY</p>
        </Card>
      </section>

      <section className="max-w-[1320px] mx-auto px-[24px] md:px-[80px] py-[48px]" id="contact-form">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-[48px] items-start">
          <div>
            <h2 className="text-[32px] font-[family-name:var(--font-sora)] font-semibold leading-[1.3] text-[var(--on-surface)] mb-[24px]">Initiate Project</h2>
            <p className="text-[16px] md:text-[18px] font-[family-name:var(--font-inter)] leading-[1.6] text-[var(--on-surface-variant)] mb-[32px] max-w-[448px]">Whether you have a specific RFP or just want to explore possibilities, our team is ready to architect your next digital experience.</p>
            <form className="space-y-[24px]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-[16px]">
                <div>
                  <label className="block text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--on-surface)] mb-[8px]">Full Name</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-[var(--surface-container)] border border-[var(--outline-variant)] rounded-[8px] px-[16px] py-[12px] text-[16px] font-[family-name:var(--font-inter)] text-[var(--on-surface)] placeholder:text-[var(--outline)] focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(184,195,255,0.2)] transition-colors" />
                </div>
                <div>
                  <label className="block text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--on-surface)] mb-[8px]">Email</label>
                  <input type="email" placeholder="john@company.com" className="w-full bg-[var(--surface-container)] border border-[var(--outline-variant)] rounded-[8px] px-[16px] py-[12px] text-[16px] font-[family-name:var(--font-inter)] text-[var(--on-surface)] placeholder:text-[var(--outline)] focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(184,195,255,0.2)] transition-colors" />
                </div>
              </div>
              <div>
                <label className="block text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--on-surface)] mb-[8px]">Company</label>
                <input type="text" placeholder="Acme Inc." className="w-full bg-[var(--surface-container)] border border-[var(--outline-variant)] rounded-[8px] px-[16px] py-[12px] text-[16px] font-[family-name:var(--font-inter)] text-[var(--on-surface)] placeholder:text-[var(--outline)] focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(184,195,255,0.2)] transition-colors" />
              </div>
              <div>
                <label className="block text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--on-surface)] mb-[8px]">Project Type</label>
                <select className="w-full bg-[var(--surface-container)] border border-[var(--outline-variant)] rounded-[8px] px-[16px] py-[12px] text-[16px] font-[family-name:var(--font-inter)] text-[var(--on-surface)] focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(184,195,255,0.2)] transition-colors appearance-none cursor-pointer">
                  <option>Web Application</option>
                  <option>Mobile App</option>
                  <option>UI/UX Design</option>
                  <option>Brand Strategy</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--on-surface)] mb-[8px]">Project Details</label>
                <textarea rows={4} placeholder="Tell us about your vision, goals, and technical requirements..." className="w-full bg-[var(--surface-container)] border border-[var(--outline-variant)] rounded-[8px] px-[16px] py-[12px] text-[16px] font-[family-name:var(--font-inter)] text-[var(--on-surface)] placeholder:text-[var(--outline)] focus:outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[rgba(184,195,255,0.2)] transition-colors resize-none" />
              </div>
              <Button variant="primary" size="md" type="submit">Submit Inquiry</Button>
            </form>
          </div>
          <Card hover={false} className="p-[32px]">
            <h3 className="text-[24px] font-[family-name:var(--font-sora)] font-semibold leading-[1.4] text-[var(--on-surface)] mb-[16px]">Commitment to Excellence</h3>
            <p className="text-[16px] font-[family-name:var(--font-inter)] leading-[1.6] text-[var(--on-surface-variant)] mb-[24px]">Our team reviews every inquiry within 24 hours. We pride ourselves on transparent communication and high-performance execution from the first touchpoint.</p>
            <div className="space-y-[16px]">
              <div className="flex items-center gap-[12px]"><span className="material-symbols-outlined text-[var(--primary)] text-[20px]">schedule</span><span className="text-[14px] font-[family-name:var(--font-inter)] text-[var(--on-surface-variant)]">24-hour response guarantee</span></div>
              <div className="flex items-center gap-[12px]"><span className="material-symbols-outlined text-[var(--primary)] text-[20px]">security</span><span className="text-[14px] font-[family-name:var(--font-inter)] text-[var(--on-surface-variant)]">NDA available upon request</span></div>
              <div className="flex items-center gap-[12px]"><span className="material-symbols-outlined text-[var(--primary)] text-[20px]">rocket_launch</span><span className="text-[14px] font-[family-name:var(--font-inter)] text-[var(--on-surface-variant)]">Fast-track onboarding available</span></div>
            </div>
          </Card>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-[24px] md:px-[80px] py-[48px]">
        <h2 className="text-[32px] font-[family-name:var(--font-sora)] font-semibold leading-[1.3] text-[var(--on-surface)] mb-[32px] text-center">Global Offices</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[24px]">
          {[{ label: "Headquarters", city: "New York" }, { label: "Europe Hub", city: "London" }, { label: "Asia-Pacific", city: "Tokyo" }].map((office) => (
            <div key={office.city} className="relative group overflow-hidden rounded-[16px] h-[320px]">
              <div className="absolute inset-0 bg-[var(--surface-container-high)]"><div className="absolute inset-0 bg-gradient-to-t from-[var(--surface)] via-transparent to-transparent opacity-80" /></div>
              <div className="absolute bottom-[24px] left-[24px]">
                <p className="text-[12px] font-[family-name:var(--font-inter)] font-semibold tracking-[0.1em] uppercase text-[var(--primary)] mb-[4px]">{office.label}</p>
                <h4 className="text-[24px] font-[family-name:var(--font-sora)] font-semibold leading-[1.4] text-[var(--on-surface)]">{office.city}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FAQ heading="Inquiry FAQ" items={contactFaqs} />
    </>
  );
}
