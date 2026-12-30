// Every icon in the site: lucide, plus CustomIcon for brand logos. IconSvg = bare svg, Icon = svg inside a span.
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarCheck,
  Code,
  Download,
  Gamepad2,
  GitPullRequest,
  House,
  Layers,
  Lightbulb,
  LockKeyhole,
  Mail,
  Maximize,
  Menu,
  MessageCircleMore,
  Moon,
  Pause,
  Play,
  Radar,
  Check,
  Plus,
  Sun,
  Tag,
  Terminal,
  TrendingUp,
  Users,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { cx } from "../../utils/generalFunctions.utils";
import { CustomIcon } from "./customIcon.component";

const lucide = {
  pause: Pause,
  play: Play,
  layers: Layers,
  lock: LockKeyhole,
  game: Gamepad2,
  ne: ArrowUpRight,
  down: ArrowDown,
  up: ArrowUp,
  moon: Moon,
  sun: Sun,
  term: Terminal,
  download: Download,
  bag: BriefcaseBusiness,
  code: Code,
  max: Maximize,
  menu: Menu,
  x: X,
  plus: Plus,
  talk: MessageCircleMore,
  pull: GitPullRequest,
  right: ArrowRight,
  bolt: Zap,
  radar: Radar,
  mail: Mail,
  calendar: CalendarCheck,
  check: Check,
  home: House,
  users: Users,
  idea: Lightbulb,
  trend: TrendingUp,
  tag: Tag,
} satisfies Record<string, LucideIcon>;

const brands = { git: "github", in: "linkedin" } as const;

export type IconName = keyof typeof lucide | keyof typeof brands;

interface IconProps {
  name: IconName;
  className?: string;
}

// one stroke for the whole site (lucide's default is 2, a bit heavy next to the DM font)
const STROKE = 1.85;

/** Bare svg, sized by className (fills its box by default). */
export const IconSvg = ({ name, className }: IconProps) => {
  const svgClass = cx("h-full w-full", className);
  if (name in brands) return <CustomIcon name={brands[name as keyof typeof brands]} className={svgClass} />;
  const Svg = lucide[name as keyof typeof lucide];
  return <Svg strokeWidth={STROKE} className={svgClass} aria-hidden="true" focusable="false" />;
};

/** 22px box by default; pass className to resize it. */
export const Icon = ({ name, className }: IconProps) => (
  <span aria-hidden="true" className={cx("[font-size:inherit] inline-flex h-[22px] w-[22px] flex-none items-center justify-center", className)}>
    <IconSvg name={name} />
  </span>
);
