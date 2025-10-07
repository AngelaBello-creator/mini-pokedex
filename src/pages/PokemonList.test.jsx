import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { FavoritesProvider } from "../context/FavoritesContext";
import PokemonList from "./PokemonList";
import { MemoryRouter } from "react-router-dom";



beforeAll(() => {
  global.fetch = jest.fn((url) => {
    if (url.includes("pokemon?limit")) {
  

      return Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            results: [
              { name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1" },
              { name: "charmander", url: "https://pokeapi.co/api/v2/pokemon/4" },
            ],
          }),
      });
    }

    if (url.includes("pokemon/1")) {
      

      return Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            id: 1,
            name: "bulbasaur",
            sprites: { front_default: "bulba.png" },
            types: [{ type: { name: "grass" } }],
          }),
      });
    }

    if (url.includes("pokemon/4")) {
    

      return Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            id: 4,
            name: "charmander",
            sprites: { front_default: "char.png" },
            types: [{ type: { name: "fire" } }],
          }),
      });
    }

    if (url.includes("type")) {
     

      return Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            results: [{ name: "grass" }, { name: "fire" }],
          }),
      });
    }

    return Promise.reject(new Error("Unknown URL"));
  });
});

afterAll(() => {
  global.fetch.mockClear();
  delete global.fetch;
});

test("renderiza Pokémon y permite buscar por nombre", async () => {
  render(
    <MemoryRouter>
      <FavoritesProvider>
        <PokemonList />
      </FavoritesProvider>
    </MemoryRouter>
  );



  const bulbasaur = await waitFor(() => screen.getByText(/bulbasaur/i));
  const charmander = await waitFor(() => screen.getByText(/charmander/i));

  expect(bulbasaur).toBeInTheDocument();
  expect(charmander).toBeInTheDocument();


  const input = screen.getByPlaceholderText(/buscar pokémon/i);
  await userEvent.type(input, "char");


  await waitFor(() => {
    expect(screen.queryByText(/bulbasaur/i)).toBeNull();
    expect(screen.getByText(/charmander/i)).toBeInTheDocument();
  });
});
