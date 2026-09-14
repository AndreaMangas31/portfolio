import { Button, Tooltip } from "@mantine/core";
import {
  IconSun,
  IconMoonStars,
  IconBrandGithub,
  IconBrandLinkedin,
  IconDownload,
} from "@tabler/icons-react";
import { Link } from "react-router-dom";
import { goToExternalPage } from "../utils/generalFunctions.utils";

const GITHUB_URL = "https://github.com/AndreaMangas31";
const LINKEDIN_URL = "https://www.linkedin.com/in/andrea-mangas-torres";

interface HeaderProps {
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  darkMode: boolean;
}

export const Header = ({ darkMode, setDarkMode }: HeaderProps) => {
  return (
    <div className="fixed top-0 h-20 items-center flex justify-between w-full px-4 sm:px-8 dark:text-white backdrop-blur-lg text-lg py-8 z-50">
      <nav
        className="hidden md:flex flex-row items-center gap-5 text-sm"
        aria-label="Primary"
      >
        <Tooltip position="bottom" withArrow offset={5} label="Go to home page">
          <Link
            to="/"
            className="flex h-fit hover:animate-pulse items-start !my-0 !p-0"
          >
            <span>Andrea Mangas</span>
          </Link>
        </Tooltip>
        <Link
          to="/#about"
          className="hover:text-green-700 dark:hover:text-green-400"
        >
          About
        </Link>
        <Link
          to="/#work"
          className="hover:text-green-700 dark:hover:text-green-400"
        >
          Work
        </Link>
        <Link
          to="/#projects"
          className="hover:text-green-700 dark:hover:text-green-400"
        >
          Projects
        </Link>
      </nav>
      <div className="flex flex-row justify-around items-center gap-2 sm:gap-4">
        <Tooltip label="GitHub" position="bottom" withArrow>
          <Button
            className="flex justify-center items-center cursor-pointer bg-transparent hover:bg-gray-200/20 h-10 w-10 px-0"
            aria-label="Open Andrea's GitHub in a new tab"
            onClick={(event) => goToExternalPage(event, GITHUB_URL)}
          >
            <IconBrandGithub
              className="w-5 h-5"
              color={darkMode ? "white" : "black"}
            />
          </Button>
        </Tooltip>
        <Tooltip label="LinkedIn" position="bottom" withArrow>
          <Button
            className="flex justify-center items-center cursor-pointer bg-transparent hover:bg-gray-200/20 h-10 w-10 px-0"
            aria-label="Open Andrea's LinkedIn in a new tab"
            onClick={(event) => goToExternalPage(event, LINKEDIN_URL)}
          >
            <IconBrandLinkedin
              className="w-5 h-5"
              color={darkMode ? "white" : "black"}
            />
          </Button>
        </Tooltip>
        <Tooltip label="Download CV" position="bottom" withArrow>
          <a
            href="/AndreaMangas_2025.pdf"
            download
            aria-label="Download Andrea's CV"
          >
            <Button className="flex justify-center items-center cursor-pointer bg-transparent hover:bg-gray-200/20 h-10 w-10 px-0">
              <IconDownload
                className="w-5 h-5"
                color={darkMode ? "white" : "black"}
              />
            </Button>
          </a>
        </Tooltip>
        <Button
          className="flex justify-center items-center cursor-pointer bg-transparent hover:bg-gray-200/20  h-10"
          style={{
            borderColor: darkMode ? "white" : "black",
          }}
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? (
            <IconSun className="w-5 h-5" color="white" />
          ) : (
            <IconMoonStars className="w-5 h-5" color="black" />
          )}
          <span
            className={`hidden sm:inline text-sm ml-2 ${!darkMode ? "text-black" : ""}`}
          >
            {!darkMode ? "Dark" : "Light"} mode
          </span>
        </Button>
      </div>
    </div>
  );
};
