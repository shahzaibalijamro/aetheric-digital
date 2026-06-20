import { LegalHero } from "@/components/sections/LegalHero";
import { Button } from "@/components/ui/Button";
import { AboutContent } from "@/components/sections/about/AboutContent";
import { LegalCTA } from "@/components/sections/LegalCTA";

export default function About() {
  return (
    <>
      <LegalHero
        label="The Agency"
        heading={<>Architecting the Future of <span className="text-[var(--primary)]">Digital Excellence</span></>}
        subtitle="Born from a passion for precision and high-performance digital craftsmanship, we partner with visionaries to build web experiences that transcend expectations."
      >
        <div className="flex flex-col md:flex-row gap-[16px] justify-center">
          <Button variant="primary" size="md">
            Meet the Team
          </Button>
          <Button variant="ghost" size="md">
            Our Process
          </Button>
        </div>
      </LegalHero>
      <AboutContent />
      <LegalCTA
        icon="rocket_launch"
        heading="Let's Build Something Exceptional Together"
        subtitle="Ready to elevate your digital presence to the premium standard? Our team is waiting to architect your future."
        buttonText="Start a Project"
      />
    </>
  );
}
