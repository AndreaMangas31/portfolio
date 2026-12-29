import { Fragment } from "react";
import { SmartLink } from "../../../components/ui/smartLink.component";
import { DetailLink } from "../services/interfaces";

/** Link row at the bottom of a detail: external ones get ↗, internal ones →. */
export const DetailActions = ({ links }: { links: readonly DetailLink[] }) => (
  <div className="mt-[26px] flex flex-wrap items-center gap-x-5 gap-y-2.5">
    {links.map((link) => (
      <Fragment key={link.href}>
        <SmartLink href={link.href} className="border-b border-b-current pb-[3px] font-bold text-brand hover:text-ink">
          {link.label} {link.href.startsWith("http") ? "↗" : "→"}
        </SmartLink>
      </Fragment>
    ))}
  </div>
);
