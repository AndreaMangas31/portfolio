import "./contact.css";
import { site } from "../../config/site";
import { Footer } from "../../components/layout/footer";
import { AvatarImage } from "../../components/ui/avatarImage.component";
import { LinkButton } from "../../components/ui/button.component";
import { Eyebrow, Section, SectionTitle } from "../../components/ui/section.component";
import { useReveal } from "../../hooks/useReveal";

export const ContactSection = () => {
  const imageRef = useReveal<HTMLImageElement>();
  return (
    <Section id="contact" wrapClassName="contact" after={<Footer />}>
      <div>
        <Eyebrow>Contact</Eyebrow>
        <SectionTitle dot>Let’s talk</SectionTitle>
        <p>What are you working on? I’d love to hear about it.</p>
        <LinkButton href={`mailto:${site.email}`} icon="ne">
          Email me
        </LinkButton>
      </div>
      <AvatarImage ref={imageRef} name="wave" />
    </Section>
  );
};
