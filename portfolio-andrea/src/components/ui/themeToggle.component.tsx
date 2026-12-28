import { useTheme } from "../../hooks/useTheme";
import { IconButton } from "./button.component";

export const ThemeToggle = () => {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <IconButton
      className="theme"
      icon={dark ? "sun" : "moon"}
      label={dark ? "Use light mode" : "Use dark mode"}
      onClick={toggle}
    />
  );
};
