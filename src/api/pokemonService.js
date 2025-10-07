const BASE = "https://pokeapi.co/api/v2";

export async function getPokemons(limit = 50) {
  const res = await fetch(`${BASE}/pokemon?limit=${limit}`);
  const data = await res.json();
  const detailed = await Promise.all(
    data.results.map(async p => {
      const d = await fetch(p.url).then(r => r.json());
      return {
        id: d.id,
        name: d.name,
        image: d.sprites.front_default,
        types: d.types.map(t => t.type.name),
      };
    })
  );
  return detailed;
}

export async function getPokemon(id) {
  const res = await fetch(`${BASE}/pokemon/${id}`);
  return res.json();
}

export async function getTypes() {
  const res = await fetch(`${BASE}/type`);
  const data = await res.json();
  return data.results.map(t => t.name);
}
