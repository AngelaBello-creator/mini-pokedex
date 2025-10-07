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
        setError("Error cargando detalle");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) return <Loader />;
  if (error) return <ErrorMessage msg={error} />;
  if (!data) return null;

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow p-6">
      <img src={data.sprites.front_default} alt={data.name} className="mx-auto w-40 h-40" />
      <h2 className="text-3xl font-bold capitalize text-center mt-2">{data.name}</h2>
      <div className="flex justify-center gap-2 mt-2">
        {data.types.map(t => (
          <span key={t.type.name} className="text-sm bg-gray-100 px-2 py-1 rounded capitalize">
            {t.type.name}
          </span>
        ))}
      </div>
      <p className="text-center mt-4">
        Altura: {data.height / 10} m · Peso: {data.weight / 10} kg
      </p>
      <div className="text-center mt-4">
        <Link to="/" className="text-blue-600 underline">← Volver</Link>
      </div>
    </div>
  );
}
