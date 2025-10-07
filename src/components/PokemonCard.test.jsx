import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import PokemonCard from "./PokemonCard";
import { FavoritesProvider } from "../context/FavoritesContext";

test("muestra nombre, tipos y permite marcar favorito", () => {
  render(
    <BrowserRouter>
      <FavoritesProvider>
        <PokemonCard
          id={25}
          name="pikachu"
          image="pikachu.png"
          types={["electric"]}
        />
      </FavoritesProvider>
    </BrowserRouter>
  );

  expect(screen.getByText(/pikachu/i)).toBeInTheDocument();
  expect(screen.getByText(/electric/i)).toBeInTheDocument();
  expect(screen.getByRole("button")).toHaveTextContent("☆");
});
