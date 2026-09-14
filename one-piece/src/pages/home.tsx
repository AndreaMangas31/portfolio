import { useEffect, useState } from "react";
import { CharacterCardSection } from "../features/character/views/CharacterCardSection";
import { BoatSection } from "../features/crew/views/BoatSection";

export const MainPage = () => {
  const [logoVisible, setLogoVisible] = useState(false);
  const [bgFailed, setBgFailed] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLogoVisible(true), 120);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="max-w-screen overflow-x-hidden">
      <section className="flex flex-col justify-center items-center bg-oceanBlue-800">
        <div className="relative w-full min-h-[70vh] lg:min-h-[85vh] overflow-hidden">
          {bgFailed ? (
            <div className="absolute inset-0 bg-gradient-to-b from-oceanBlue-500 to-oceanBlue-900" />
          ) : (
            <img
              alt=""
              className="absolute inset-0 h-full w-full object-cover blur-sm scale-105"
              src="/images/background.png"
              onError={() => setBgFailed(true)}
            />
          )}
          <div className="absolute inset-0 bg-oceanBlue-900/20" />
          {logoFailed ? (
            <h1
              className={
                "absolute top-[28%] left-6 sm:left-[8%] text-5xl sm:text-7xl lg:text-8xl font-extrabold text-white drop-shadow-lg transform transition-all duration-700 ease-out " +
                (logoVisible
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-16 opacity-0")
              }
            >
              ONE PIECE
            </h1>
          ) : (
            <img
              alt="One Piece logo"
              className={
                "absolute top-[18%] lg:top-[calc(50%-180px)] left-4 sm:left-[8%] w-[min(900px,92vw)] px-4 sm:px-8 transform transition-all duration-700 ease-out will-change-transform " +
                (logoVisible
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-40 opacity-0")
              }
              src="/images/logo.png"
              onError={() => setLogoFailed(true)}
            />
          )}
        </div>
      </section>

      <section className="bg-oceanBlue-700 flex flex-col gap-10 p-8 sm:p-16">
        <h2 className="w-full text-start text-white text-3xl uppercase font-bold">
          What is One Piece?
        </h2>
        <div className="flex flex-col lg:flex-row xl:justify-between items-center gap-14 lg:gap-20 text-white">
          <p className="text-lg sm:text-xl text-justify">
            One Piece is set in a vast and vibrant world where mighty pirates,
            fearless adventurers, and mysterious creatures roam the endless seas
            in pursuit of dreams, glory, and freedom. At the heart of this world
            lies the ultimate prize: the legendary treasure known as the “One
            Piece.” Hidden somewhere deep within the Grand Line —a perilous and
            unpredictable sea filled with strange islands, powerful enemies, and
            countless wonders— the treasure was said to be left behind by the
            legendary Pirate King, Gol D. Roger. Before his execution, Roger’s
            final words ignited an era of chaos and excitement, inspiring
            countless people across the world to take to the seas and chase
            their own destiny. It marked the beginning of the Great Pirate Era,
            where crews from every corner of the globe now compete, clash, and
            form alliances in search of the treasure that promises unimaginable
            wealth, power, and eternal fame. Whoever discovers the One Piece
            will inherit the will of Roger himself, becoming the next Pirate
            King —a symbol of ultimate freedom upon the seas. But the path is
            treacherous, filled with ancient mysteries, powerful rivals, and the
            unpredictable forces of the world’s three great powers. For those
            daring enough to embark on this grand adventure, the sea offers both
            danger and the chance to make history.
          </p>
          {photoFailed ? (
            <div className="h-[280px] w-full max-w-md rounded-lg bg-oceanBlue-900/50 border border-white/10 flex items-center justify-center text-white/70">
              The Great Pirate Era
            </div>
          ) : (
            <img
              alt="One Piece world"
              className="h-[280px] sm:h-[450px] w-full max-w-md object-cover rounded-lg"
              src="/images/description-photo.png"
              onError={() => setPhotoFailed(true)}
            />
          )}
        </div>
      </section>

      <CharacterCardSection />
      <BoatSection />
    </div>
  );
};
