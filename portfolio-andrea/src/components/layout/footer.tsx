import { site } from "../../config/site";
import { IconLink } from "../ui/button.component";
import { Icon } from "../ui/icon.component";
import { interactive, pageContainer } from "../ui/styles";
import { cx } from "../../utils/generalFunctions.utils";
import { Logo } from "./logo";

const link = cx(interactive, "flex items-center gap-1 text-[14px] font-bold hover:text-brand single:text-[13px]");
const linkIcon = "h-4 w-4 single:h-[13px] single:w-[13px]";

export const Footer = () => (
  <footer
    className={cx(pageContainer, "flex items-center justify-between gap-[30px] border-t border-t-line py-7 single:gap-4 single:py-6")}
  >
    <Logo
      label="Andrea Mangas, back to top"
      className="gap-[14px] hover:text-brand single:text-[20px]"
      bloomClassName="single:hidden"
    />
    <div className="flex items-center gap-[30px] single:gap-4">
      <a href={site.github} target="_blank" rel="noopener noreferrer" className={link}>
        GitHub <Icon name="ne" className={linkIcon} />
      </a>
      <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={link}>
        LinkedIn <Icon name="ne" className={linkIcon} />
      </a>
      <IconLink
        href="#home"
        icon="up"
        label="Back to top"
        className="gap-1 text-[14px] font-bold hover:text-brand single:text-[13px]"
      />
    </div>
  </footer>
);
