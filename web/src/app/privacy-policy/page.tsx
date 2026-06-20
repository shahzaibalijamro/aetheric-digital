import { LegalHero } from "@/components/sections/LegalHero";
import { PrivacyContent } from "@/components/sections/privacy/PrivacyContent";
import { LegalCTA } from "@/components/sections/LegalCTA";

export default function PrivacyPolicy() {
  return (
    <>
      <LegalHero
        heading="Privacy Policy"
        subtitle="Your trust is our foundation. Explore how Aetheric Digital handles your data with the same precision and security we apply to our digital craftsmanship."
      />
      <PrivacyContent />
      <LegalCTA
        icon="shield"
        heading="Questions about our privacy practices?"
        subtitle="Our legal team is available to address any concerns about how we handle, store, and protect your data."
        buttonText="Contact Privacy Team"
      />
    </>
  );
}
