import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPokemon } from "../api/pokemonService";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

export default function PokemonDetail() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const p = await getPokemon(id);
        setData(p);
      } catch (e) {
        setError("Error cargant detall");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage msg={error} />;
  if (!data) return null;

  const typeColors = {
    grass: "bg-green-400",
    fire: "bg-red-400",
    water: "bg-blue-400",
    electric: "bg-yellow-300 text-black",
    poison: "bg-purple-400",
    bug: "bg-lime-400",
    normal: "bg-gray-300",
    fairy: "bg-pink-300",
    ground: "bg-amber-500",
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-red-100 via-white to-blue-100 p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 text-center border border-gray-200">

        <img
          src={
            data.sprites.other?.["official-artwork"]?.front_default ||
            data.sprites.front_default
          }
          alt={data.name}
          className="mx-auto w-48 h-48 drop-shadow-lg"
        />

        <h2 className="text-4xl font-bold capitalize text-gray-800 mt-3 tracking-wide">
          {data.name}
        </h2>

        <div className="flex justify-center gap-2 mt-3">
          {data.types.map((t) => (
            <span
              key={t.type.name}
              className={`text-white text-sm font-semibold px-3 py-1 rounded-full ${
                typeColors[t.type.name] || "bg-gray-400"
              }`}
            >
              {t.type.name}
            </span>
          ))}
        </div>

        <p className="text-center mt-5 text-gray-700">
           <b>Alçada:</b> {data.height / 10} m ·  <b>Pes:</b>{" "}
          {data.weight / 10} kg
        </p>

        <div className="mt-6 bg-gray-50 rounded-xl p-4 shadow-inner">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
             Habilitats
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {data.abilities.map((a) => (
              <span
                key={a.ability.name}
                className="bg-gradient-to-r from-purple-300 to-indigo-300 text-gray-800 font-medium px-3 py-1 rounded-full capitalize shadow-sm"
              >
                {a.ability.name}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-6 bg-gray-50 rounded-xl p-4 shadow-inner text-left">
          <h3 className="text-lg font-semibold text-gray-800 mb-3 text-center">
            Estadístiques base
          </h3>
          <ul className="space-y-3">
            {data.stats.map((s) => (
              <li
                key={s.stat.name}
                className="flex flex-col text-gray-700 capitalize"
              >
                <div className="flex justify-between mb-1">
                  <span>{s.stat.name}</span>
                  <span className="font-semibold">{s.base_stat}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
                  <div
                    className="bg-blue-500 h-3 rounded-full"
                    style={{
                      width: `${Math.min(s.base_stat, 100)}%`,
                    }}
                  ></div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8">
          <Link
            to="/"
            className="inline-block px-6 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg shadow hover:opacity-90 transition"
          >
            ← Tornar a la Pokédex
          </Link>
        </div>
      </div>
    </div>
  );
}
