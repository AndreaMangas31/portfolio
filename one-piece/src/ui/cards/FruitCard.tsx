import { panel } from "../styles";
import { Link } from "react-router-dom";
import { Fruit } from "../../api/interfaces";
import { displayValue } from "../../shared/helpers";
import { FruitArt } from "../media/FruitArt";

export const FruitCard = ({ fruit }: { fruit: Fruit }) => {
  return (
    <Link
      to={`/fruit/${fruit.id}`}
      className={`${panel} flex flex-col gap-2 hover:border-ink`}
    >
      <FruitArt name={fruit.name} filename={fruit.filename} />
      <h3 className="font-bold leading-snug">{fruit.name}</h3>
      <p className="text-sm text-oceanBlue-600">{displayValue(fruit.type)}</p>
      {fruit.description && (
        <p className="text-sm text-oceanBlue-700 leading-relaxed line-clamp-4">
          {fruit.description}
        </p>
      )}
    </Link>
  );
};
