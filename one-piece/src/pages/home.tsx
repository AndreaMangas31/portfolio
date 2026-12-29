import { action, comic, pageWidth } from "../ui/styles";
import { Users } from "lucide-react";
import { Link } from "react-router-dom";
import { CharacterCardSection } from "../features/character/views/CharacterCardSection";
import { BoatSection } from "../features/crew/views/BoatSection";

export const MainPage = () => (
  <>
    <section className="grid min-h-[calc(var(--bar)+clamp(395px,110vw,575px))] items-end overflow-hidden border-b-[5px] border-ink bg-oceanBlue-500 bg-[url(/images/background.webp)] bg-cover bg-[position:75%_center] pt-[var(--bar)] sm:min-h-[calc(var(--bar)+clamp(355px,41vw,840px))] sm:items-center sm:bg-[position:50%_64%]">
      <div className={`${pageWidth} pb-[5%] sm:pb-0`}>
        <h1 className="w-fit origin-left -rotate-[5deg] font-comic text-[clamp(3.55rem,13.7vw,5rem)] leading-[.96] tracking-[.012em] text-white drop-shadow-[.028em_.055em_0_#071a35] [-webkit-text-stroke:.077em_#071a35] [paint-order:stroke_fill] sm:text-[min(7.7vw,10rem)]">
          <Link to="/explore">
            Explore the
            <br />
            <span className="text-[1.09em] text-gold">Grand Line</span>
          </Link>
        </h1>
      </div>
    </section>
    <CharacterCardSection />
    <section className={`${pageWidth} my-12 flex flex-col items-center justify-around gap-8 md:my-20 md:flex-row`}>
      <div className="max-w-lg space-y-5 text-lg leading-relaxed">
        <h2 className={`${comic} text-4xl sm:text-5xl`}>What is One Piece?</h2>
        <p>
          Before his execution, the Pirate King Gol D. Roger left the world with
          a challenge. His treasure was out there, somewhere beyond the horizon,
          waiting for anyone bold enough to find it.
        </p>
        <p>
          Years later, Monkey D. Luffy sets sail in a tiny boat with a straw hat
          and a dream of becoming the next Pirate King. His first order of
          business? Finding a crew.
        </p>
        <Link className={action} to="/explore?tab=crews">
          <Users />
          Explore pirate crews
        </Link>
      </div>
      <img
        className="w-4/5 max-w-md md:w-2/5"
        width="873"
        height="786"
        loading="lazy"
        src="/images/description-photo.png"
        alt="The Straw Hats together"
      />
    </section>
    <BoatSection />
  </>
);
