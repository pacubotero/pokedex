# Pokédex

An interactive Pokédex web app for the original 151 (Generation I) Pokémon. Browse and search the roster, then dive into any Pokémon to see its types, base stats, sprites, and full move list — with move descriptions pulled on demand. Data is fetched from the public [PokéAPI](https://pokeapi.co/) and cached in the browser so revisited Pokémon and moves load instantly.

> ### 🔴 Live Demo
> **[pokedex-originals.netlify.app](https://pokedex-originals.netlify.app/)**

## Features

- **Searchable side navigation** — filter the 151 Pokémon by name or Pokédex number.
- **Detailed Pokémon cards** — name, Pokédex number, color-coded type badges, and a large artwork image.
- **Base stats** — HP, Attack, Defense, Sp. Atk, Sp. Def, and Speed rendered as animated bars.
- **Sprite gallery** — the available official sprites for each Pokémon.
- **Move explorer** — the full move list, alphabetically sorted; click a move to open a modal with its in-game description.
- **Local caching** — Pokémon and move data are stored in `localStorage` to avoid redundant API calls.
- **Responsive layout** — a collapsible menu drives the mobile experience.

## Tech Stack

| | | |
|:-:|:--|:--|
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" width="26" height="26" alt="React logo" /> | **[React](https://react.dev/)** | UI library (function components + hooks) |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" width="26" height="26" alt="Vite logo" /> | **[Vite](https://vite.dev/)** | Dev server and build tooling |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" width="26" height="26" alt="JavaScript logo" /> | **JavaScript (ES Modules)** | Application logic |
| <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" width="26" height="26" alt="CSS logo" /> | **CSS** | Styling (no UI framework) |
| <img src="./public/pokeball.svg" width="26" height="26" alt="PokéAPI" /> | **[PokéAPI](https://pokeapi.co/)** | Pokémon and move data source |
