import "./footer.css";
import { site } from "../../config/site";
import { IconLink } from "../ui/button.component";
import { Icon } from "../ui/icon.component";
import { Logo } from "./logo";

export const Footer = () => (
  <footer className="wrap">
    <Logo label="Andrea Mangas, back to top" />
    <a href={site.github} target="_blank" rel="noopener noreferrer">
      GitHub <Icon name="ne" />
    </a>
    <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
      LinkedIn <Icon name="ne" />
    </a>
    <IconLink href="#home" icon="up" label="Back to top" />
  </footer>
);
