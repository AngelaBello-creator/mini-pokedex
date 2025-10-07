# Mini Pokédex

Una Pokédex interactiva desenvolupada amb **React + Vite**, **Tailwind CSS** i **testing amb Jest + React Testing Library**.  
Mostra una llista de Pokémon obtinguts des de la **PokeAPI**, permet cercar-los, filtrar-los per tipus i marcar-los com a favorits ⭐.

---

## Característiques principals

- **Cerca** per nom de Pokémon.
- **Filtre** per tipus (aigua, foc, planta...).
- **Favorits** persistents amb Context API i desats automàticament a *localStorage*.
- **Disseny responsive** amb Tailwind CSS.
- **Tests automàtics** amb Jest i React Testing Library.
- **Consum de dades** des de `pokemonService.js` amb `fetch`.

---

## Tecnologies utilitzades

- **React + Vite**
- **TailwindCSS**
- **React Router DOM**
- **Jest + React Testing Library**
- **PokeAPI**

---

##  Vistes del projecte

### Versió d’escriptori
![Pokédex Escriptori](./src/assets/Imagen8.png)

### Versió mòbil
![Pokédex Mòbil](./src/assets/Imagen10.png)

---

## Instal·lació i ús

```bash
# Clonar el repositori
git clone https://github.com/AngelaBello-creator/mini-pokedex.git

# Entrar al projecte
cd mini-pokedex

# Instal·lar dependències
npm install

# Executar el servidor de desenvolupament
npm run dev

# Executar els tests
npm run test

