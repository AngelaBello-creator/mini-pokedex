export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Buscar Pokémon..."
      value={value}
      onChange={e => onChange(e.target.value)}
      className="border rounded px-3 py-2 w-full md:w-64"
    />
  );
}
