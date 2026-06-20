import { LegalHero } from "@/components/sections/LegalHero";
import { Button } from "@/components/ui/Button";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { PortfolioContent } from "@/components/sections/portfolio/PortfolioContent";
import { Process } from "@/components/sections/Process";
import { FAQ } from "@/components/ui/FAQ";
import { LegalCTA } from "@/components/sections/LegalCTA";

const faqItems = [
  {
    q: "Are these results typical for every project?",
    a: "While every project is unique, our results-oriented approach consistently delivers significant improvements in activation, conversion, and operational efficiency. We set clear KPIs at the discovery phase to ensure measurable success.",
    open: true,
  },
  {
    q: "Do you work with startups or enterprise clients?",
    a: "We work with both. Our flexible framework allows us to provide high-velocity MVP builds for startups and complex, secure legacy migrations for large enterprise organizations.",
  },
  {
    q: "How long does a deep-dive case study take to implement?",
    a: "Most of our high-impact transformations take between 8 to 16 weeks from initial discovery to final deployment, depending on the scale and complexity of the requirements.",
  },
];

export default function Portfolio() {
  return (
    <>
      <LegalHero
        label="Success Stories"
        heading={<>Engineering Success: <span className="text-[var(--primary)]">Our Case Studies</span></>}
        subtitle="Explore how we combine elite engineering with aesthetic precision to deliver measurable impact for world-class brands across the digital landscape."
      >
        <div className="flex flex-col md:flex-row gap-[16px] justify-center">
          <Button variant="primary" size="md">
            Explore Our Impact
          </Button>
          <Button variant="ghost" size="md">
            Book a Strategy Call
          </Button>
        </div>
      </LegalHero>
      <TrustedBy />
      <PortfolioContent />
      <Process />
      <FAQ heading="Common Inquiries" items={faqItems} />
      <LegalCTA
        icon="rocket_launch"
        heading="Ready to Build Your Success Story?"
        subtitle="Join the ranks of leading brands partnering with Aetheric Digital to define the next generation of digital excellence."
        buttonText="Start a Project"
      />
    </>
  );
}
