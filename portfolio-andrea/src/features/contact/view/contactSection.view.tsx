import { site } from "../../../config/site";
import { Footer } from "../../../components/layout/footer";
import { AvatarImage } from "../../../components/ui/avatarImage.component";
import { LinkButton } from "../../../components/ui/button.component";
import { Eyebrow, Section, SectionTitle } from "../../../components/ui/section.component";
import { bodyText } from "../../../components/ui/styles";
import { useReveal } from "../../../hooks/useReveal";
import { cx } from "../../../utils/generalFunctions.utils";

export const ContactSection = () => {
  const imageRef = useReveal<HTMLImageElement>();
  return (
    <Section
      id="contact"
      className="bg-wash"
      wrapClassName="flex items-center justify-between overflow-hidden single:flex-col single:[align-items:start]"
      after={<Footer />}
    >
      <div className="pb-[50px] pt-[18px] single:pb-2.5 single:pt-0">
        <Eyebrow>Contact</Eyebrow>
        <SectionTitle className="text-[length:clamp(78px,9vw,136px)] leading-[1.03] tracking-[-0.088em] compact:text-[length:9.7vw] single:text-[length:17vw]">
          Let’s talk
        </SectionTitle>
        <p className={cx(bodyText, "pb-7 pt-[18px] compact:max-w-[300px] single:pb-[21px] single:pt-3 single:text-[16px]")}>What are you working on? I’d love to hear about it.</p>
        <LinkButton href={`mailto:${site.email}`} icon="ne">
          Email me
        </LinkButton>
      </div>
      <AvatarImage
        ref={imageRef}
        name="wave"
        className="mb-[-4%] w-[42%] single:pointer-events-none single:mb-[-5%] single:ml-0 single:mr-[-5%] single:mt-[-30px] single:w-[72%] single:max-w-[320px] single:[align-self:end]"
      />
    </Section>
  );
};
