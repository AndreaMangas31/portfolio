export function goToExternalPage(
  e: React.MouseEvent<HTMLButtonElement, MouseEvent>,
  url: string
) {
  e.preventDefault();
  window.open(url, "_blank", "noopener,noreferrer");
}

/** Une clases CSS ignorando valores falsos: cx("a", cond && "b"). */
export const cx = (...classes: Array<string | false | null | undefined>): string =>
  classes.filter(Boolean).join(" ");

/** Abre en pestaña nueva solo los enlaces externos (http/https). */
export const externalProps = (href?: string): { target?: string; rel?: string } =>
  href && /^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
