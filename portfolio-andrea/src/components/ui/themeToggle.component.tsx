import { useTheme } from "../../hooks/useTheme";
import { IconButton } from "./button.component";

export const ThemeToggle = () => {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <IconButton
      className="h-[21px] w-[21px] hover:text-brand single:w-[18px]"
      icon={dark ? "sun" : "moon"}
      label={dark ? "Use light mode" : "Use dark mode"}
      onClick={toggle}
    />
  );
};
