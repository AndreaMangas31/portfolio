import { Compass } from "lucide-react";
import { Link } from "react-router-dom";
import { action, comic, pageWidth } from "../ui/styles";

export const NotFoundPage = () => (
  <section
    className={`${pageWidth} flex flex-col items-center gap-6 py-20 text-center`}
  >
    <img src="/images/hat.svg" alt="" className="w-24" />
    <h1 className={`${comic} text-5xl lg:text-7xl`}>Lost at sea</h1>
    <p className="max-w-md text-lg">
      This page isn’t on any map of the Grand Line. Let’s head back to port.
    </p>
    <Link className={action} to="/">
      <Compass aria-hidden="true" />
      Back home
    </Link>
  </section>
);
