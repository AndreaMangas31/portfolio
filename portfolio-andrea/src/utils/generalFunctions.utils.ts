import { twMerge } from "tailwind-merge";

/** Joins classes, skips falsy ones and lets later tailwind classes win: cx("h-4", big && "h-6"). */
export const cx = (...classes: Array<string | false | null | undefined>): string => twMerge(classes);

/** Only external links (http/https) open in a new tab. */
export const externalProps = (href?: string): { target?: string; rel?: string } =>
  href && /^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
