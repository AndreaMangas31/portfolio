import { IconName } from "../../../components/ui/icon.component";
import { AvatarName } from "../../../assets/avatars/avatars";

export interface Look {
  avatar: AvatarName;
  icon: IconName;
  label: string;
}

/** Poses del selector de la portada, en el orden de los botones. */
export const looks: Look[] = [
  { avatar: "cto", icon: "bag", label: "Work" },
  { avatar: "dev", icon: "code", label: "Developer" },
  { avatar: "play", icon: "game", label: "Gaming" },
];

export const DEFAULT_LOOK = 1;

export const heroCopy = {
  greeting: "Hello, world!",
  lead: "I build interfaces in React and Vue, connect them to APIs and make AI agents for developers.",
};
