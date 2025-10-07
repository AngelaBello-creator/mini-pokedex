import { useEffect, useState } from "react";
import { getPokemons, getTypes } from "../api/pokemonService";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import SearchBar from "../components/SearchBar";
import TypeFilter from "../components/TypeFilter";
import PokemonCard from "../components/PokemonCard";
import { useFavorites } from "../context/FavoritesContext";

export default function PokemonList() {
  const [pokemons, setPokemons] = useState([]);
  const [types, setTypes] = useState([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState(null);
  const [showFavs, setShowFavs] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { favorites } = useFavorites();

  useEffect(() => {
    (async () => {
      try {
        const [pokes, t] = await Promise.all([getPokemons(), getTypes()]);
        setPokemons(pokes);
        setTypes(t);
      } catch (e) {
        console.error(e);
        setError("Error cargando datos. Intenta recargar la página.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = pokemons.filter((p) => {
    const matchName = p.name.toLowerCase().includes(query.toLowerCase());
    const matchType = filter ? p.types.includes(filter) : true;
    const matchFav = showFavs ? favorites.includes(p.id) : true;
    return matchName && matchType && matchFav;
  });

  if (loading) return <Loader />;
  if (error) return <ErrorMessage msg={error} />;

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-3 justify-between items-center">
        <SearchBar value={query} onChange={setQuery} />
        <TypeFilter types={types} selected={filter} onSelect={setFilter} />
        <button
          onClick={() => setShowFavs(!showFavs)}
          className={`border px-3 py-1 rounded transition-colors ${
            showFavs
              ? "bg-yellow-400 text-black border-yellow-500"
              : "bg-white hover:bg-gray-100"
          }`}
        >
          {showFavs ? "Mostrar todos" : "Solo favoritos "}
        </button>
      </div>

     
      {filtered.length === 0 ? (
        <p className="text-center text-gray-500 mt-6">
          No se han encontrado Pokémon.
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {filtered.map((p) => (
            <PokemonCard key={p.id} {...p} />
          ))}
        </div>
      )}
    </div>
  );
}
