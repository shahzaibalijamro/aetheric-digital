import { LegalHero } from "@/components/sections/LegalHero";
import { Button } from "@/components/ui/Button";
import { ContactContent } from "@/components/sections/contact/ContactContent";

export default function Contact() {
  return (
    <>
      <LegalHero
        label="Contact"
        heading="Let's Ignite Your Next Big Idea"
        subtitle="Ready to transform your digital presence? Reach out to our team of craftsmen and let's build something extraordinary together."
      >
        <Button variant="primary" size="md" href="#contact-form">
          Send a Message
        </Button>
      </LegalHero>
      <ContactContent />
    </>
  );
}
