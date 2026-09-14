import { Link } from "react-router-dom";
import { Crew } from "../../api/interfaces";
import { displayValue, isYonkoCrew } from "../../shared/helpers";

export const CrewCard = ({ crew }: { crew: Crew }) => (
  <Link
    to={`/crew/${crew.id}`}
    className="flex flex-col gap-2 rounded-lg bg-white p-5 text-oceanBlue-800 shadow hover:shadow-xl transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-oceanBlue-400"
  >
    <div className="flex items-start justify-between gap-2">
      <h3 className="font-bold text-lg leading-snug">{crew.name}</h3>
      {isYonkoCrew(crew.is_yonko) && (
        <span className="shrink-0 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-customRed-500 text-white">
          Yonko
        </span>
      )}
    </div>
    <p className="text-sm text-oceanBlue-600">{crew.roman_name}</p>
    <p className="text-sm">
      <span className="font-medium">Status:</span> {displayValue(crew.status)}
    </p>
    <p className="text-sm">
      <span className="font-medium">Total bounty:</span>{" "}
      {displayValue(crew.total_prime)}
    </p>
  </Link>
);
