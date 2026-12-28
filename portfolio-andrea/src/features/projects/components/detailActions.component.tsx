import { Fragment } from "react";
import { SmartLink } from "../../../components/ui/smartLink.component";
import { DetailLink } from "../services/interfaces";

/** Fila de enlaces al pie de una ficha: externos con ↗, internos con →. */
export const DetailActions = ({ links }: { links: readonly DetailLink[] }) => (
  <div className="actions">
    {links.map((link) => (
      <Fragment key={link.href}>
        <SmartLink href={link.href}>
          {link.label} {link.href.startsWith("http") ? "↗" : "→"}
        </SmartLink>
      </Fragment>
    ))}
  </div>
);
