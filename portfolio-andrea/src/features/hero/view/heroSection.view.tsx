import { useEffect, useRef } from "react";
import "../hero.css";
import { site } from "../../../config/site";
import { IconLink, LinkButton } from "../../../components/ui/button.component";
import { Icon } from "../../../components/ui/icon.component";
import { enter } from "../../../utils/motion.utils";
import { AvatarPose } from "../components/avatarPose.component";
import { heroCopy } from "../services/data";

export const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  // Entrada escalonada del texto y de la ventana al cargar.
  useEffect(() => {
    const items = heroRef.current?.querySelectorAll(".words > *, .studio") ?? [];
    items.forEach((el, i) => enter(el, { delay: i === 5 ? 110 : 65 * i, distance: 18 }));
  }, []);

  return (
    <section id="home">
      <div className="wrap hero" ref={heroRef}>
        <div className="words">
          <div className="hello mono">
            <Icon name="term" />
            {heroCopy.greeting}
            <span className="caret" />
          </div>
          <h1>
            Andrea
            <br />
            Mangas<span>.</span>
          </h1>
          <p className="job">{site.role}</p>
          <p className="lead">{heroCopy.lead}</p>
          <div className="ctas">
            <LinkButton href="#projects" icon="down">
              View projects
            </LinkButton>
            <IconLink href={site.github} icon="git" label="GitHub" />
            <IconLink href={site.linkedin} icon="in" label="LinkedIn" />
            {site.cv.href && (
              <IconLink
                href={site.cv.href}
                download={site.cv.fileName}
                icon="download"
                label="Download CV (PDF)"
                title="Download CV"
              />
            )}
          </div>
        </div>
        <AvatarPose />
      </div>
    </section>
  );
};
