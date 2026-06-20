import { LegalHero } from "@/components/sections/LegalHero";
import { TermsContent } from "@/components/sections/terms/TermsContent";
import { LegalCTA } from "@/components/sections/LegalCTA";

export default function TermsAndConditions() {
  return (
    <>
      <LegalHero
        heading="Terms &amp; Conditions"
        subtitle="Governing the standards of digital partnership. Ensuring transparency, quality, and mutual excellence in every high-performance engagement."
      />
      <TermsContent />
      <LegalCTA
        icon="gavel"
        heading="Questions regarding our terms?"
        subtitle="Our legal team is available to clarify any aspect of our partnership standards and operational protocols."
        buttonText="Contact Legal Support"
      />
    </>
  );
}
