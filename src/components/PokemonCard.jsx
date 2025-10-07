import { Link } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";

export default function PokemonCard({ id, name, image, types }) {
  const { favorites, toggleFavorite } = useFavorites();
  const isFav = favorites.includes(id);

  return (
    <div className="relative border rounded-xl bg-white shadow hover:shadow-lg p-3 flex flex-col items-center">
      <button
        className="absolute top-2 right-2 text-xl"
        onClick={() => toggleFavorite(id)}
        title="Marcar como favorito"
      >
        {isFav ? "⭐" : "☆"}
      </button>

      <Link to={`/pokemon/${id}`} className="w-full flex flex-col items-center">
        <img src={image} alt={name} className="w-24 h-24" />
        <h3 className="capitalize font-semibold mt-2">{name}</h3>
        <div className="flex flex-wrap justify-center gap-1 mt-1">
          {types.map((t) => (
            <span
              key={t}
              className="text-xs bg-gray-100 px-2 py-1 rounded capitalize"
            >
              {t}
            </span>
          ))}
        </div>
      </Link>
    </div>
  );
}
