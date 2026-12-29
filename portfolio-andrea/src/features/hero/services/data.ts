import { IconName } from "../../../components/ui/icon.component";
import { AvatarName } from "../../../assets/avatars/avatars";

export interface Look {
  avatar: AvatarName;
  icon: IconName;
  label: string;
}

/** Hero look picker, same order as the buttons. */
export const looks: Look[] = [
  { avatar: "cto", icon: "bag", label: "Work" },
  { avatar: "dev", icon: "code", label: "Developer" },
  { avatar: "play", icon: "game", label: "Gaming" },
];

export const DEFAULT_LOOK = 1;

export const heroCopy = {
  greeting: "Hello, world!",
  lead: "I build web apps with **React and Vue**,",
  leadLink: "lead an engineering team",
  leadEnd: "and create **AI tools for developers**.",
};
