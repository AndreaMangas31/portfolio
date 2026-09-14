import { Button } from "@mantine/core";
import { Card } from "../../utils/interfaces";
import {
  IconBrandGithub,
  IconBrandLinkedin,
} from "@tabler/icons-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

interface CollapsableCardProps {
  card: Card;
  isExpanded: boolean;
}

const isInternalLink = (href: string) => href.startsWith("/");

export const CollapsableCard = ({ card, isExpanded }: CollapsableCardProps) => {
  const hasVideos = card?.shortVideo && card.shortVideo?.length > 0;
  const showGithub = Boolean(card.github && card.github !== card.link);

  return (
    <div
      className={`flex group bg-slate-200  dark:bg-gray-800/40 shadow-md h-full rounded-lg border border-gray-600 group-hover:shadow-2xl group-hover:shadow-green-400/40  group-hover:border-green-700 group-hover:border-2 group-hover:scale-105 ${
        isExpanded ? "flex-row" : "flex-col"
      }`}
      style={{
        flexDirection: isExpanded ? "row" : "column",
      }}
    >
      <img
        src={card.photo}
        alt={card.name}
        className={`w-full h-48 object-cover rounded-t-lg ${
          isExpanded &&
          ` group-hover:rounded-l-md group-hover:rounded-tr-none group-hover:h-full h-full group-hover:w-60`
        }`}
      />
      <div className="flex flex-col gap-4 p-4 min-w-0">
        <h2 className={`text-lg font-bold mb-2 dark:text-white `}>
          {card.name}
        </h2>
        <p className={`dark:text-gray-400 ${!isExpanded && "line-clamp-2"}`}>
          {card.description}
        </p>
        {!isExpanded && card.tags && card.tags.length > 0 && (
          <ul className="flex flex-wrap gap-1 mt-auto">
            {card.tags.slice(0, 3).map((tag) => (
              <li
                key={tag}
                className="text-xs px-2 py-0.5 rounded-full border border-green-700/40 text-green-700 dark:text-green-400 dark:border-green-400/40"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
        {isExpanded && (
          <div className="flex flex-col gap-4 mt-auto">
            {card.tags && card.tags.length > 0 && (
              <ul className="flex flex-wrap gap-1">
                {card.tags.map((tag) => (
                  <li
                    key={tag}
                    className="text-xs px-2 py-0.5 rounded-full border border-green-700/40 text-green-700 dark:text-green-400 dark:border-green-400/40"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}
            {hasVideos && (
              <div className="flex overflow-x-auto gap-4 py-2 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
                {card?.shortVideo?.map((videoUrl, id) => {
                  const thumbnail = card?.shortVideoThumbnails?.[id] ?? "";

                  return (
                    <motion.a
                      key={id}
                      href={videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className=" relative min-w-[200px] h-20 gap-2 rounded-lg flex flex-row items-center  overflow-hidden group/link bg-gradient-to-br from-gray-700 to-gray-800"
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 100 }}
                    >
                      {thumbnail && (
                        <img
                          src={thumbnail}
                          alt={`LinkedIn post ${id + 1}`}
                          className="w-[60%] h-full object-cover"
                          loading="lazy"
                        />
                      )}

                      <div className="flex flex-col items-center text-center text-white">
                        <IconBrandLinkedin
                          size={28}
                          className="text-blue-400 "
                        />
                        <span className="text-sm font-medium">View Post</span>
                      </div>
                    </motion.a>
                  );
                })}
              </div>
            )}
            <div className="flex flex-wrap gap-3">
              {isInternalLink(card.link) ? (
                <Button
                  className="green-button !w-fit"
                  component={Link}
                  to={card.link}
                  onClick={(event) => event.stopPropagation()}
                >
                  <span>Learn More</span>
                </Button>
              ) : (
                <Button
                  className="green-button !w-fit"
                  component="a"
                  href={card.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(event) => event.stopPropagation()}
                >
                  <span>Learn More</span>
                </Button>
              )}
              {showGithub && (
                <Button
                  className="flex gap-2 dark:bg-black border dark:border-green-400 dark:text-green-400 dark:hover:bg-gray-800 border-green-700 text-green-700 bg-white !w-fit"
                  component="a"
                  href={card.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(event) => event.stopPropagation()}
                >
                  <IconBrandGithub size={18} />
                  <span>GitHub</span>
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
