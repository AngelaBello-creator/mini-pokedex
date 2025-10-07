import { Routes, Route, Link } from "react-router-dom";
import PokemonList from "./pages/PokemonList";
import PokemonDetail from "./pages/PokemonDetail";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-red-100 via-white to-blue-100 text-gray-900">

      <header className="p-4 bg-white/90 backdrop-blur shadow-md sticky top-0 z-10 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-600 hover:text-blue-800 transition">
          Mini Pokédex
        </Link>
      </header>

      <main className="flex-grow flex justify-center items-center p-6">
        <Routes>
          <Route path="/" element={<PokemonList />} />
          <Route path="/pokemon/:id" element={<PokemonDetail />} />
        </Routes>
      </main>

      <footer className="text-center py-3 text-sm text-gray-500 bg-white/60 mt-4">
        © 2025 Mini Pokédex by Angela Bello
      </footer>
    </div>
  );
}
