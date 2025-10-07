export default function TypeFilter({ types, selected, onSelect }) {
  return (
    <div className="flex gap-2 overflow-x-auto py-2">
      <button
        onClick={() => onSelect(null)}
        className={`px-3 py-1 border rounded ${selected===null?'bg-blue-600 text-white':''}`}
      >Todos</button>
      {types.map(t => (
        <button
          key={t}
          onClick={() => onSelect(t)}
          className={`px-3 py-1 border rounded capitalize ${selected===t?'bg-blue-600 text-white':''}`}
        >{t}</button>
      ))}
    </div>
  );
}
