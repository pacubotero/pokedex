# Pokédex

An interactive Pokédex web app for the original 151 (Generation I) Pokémon. Browse and search the roster, then dive into any Pokémon to see its types, base stats, sprites, and full move list — with move descriptions pulled on demand. Data is fetched from the public [PokéAPI](https://pokeapi.co/) and cached in the browser so revisited Pokémon and moves load instantly.

## Features

- **Searchable side navigation** — filter the 151 Pokémon by name or Pokédex number.
- **Detailed Pokémon cards** — name, Pokédex number, color-coded type badges, and a large artwork image.
- **Base stats** — HP, Attack, Defense, Sp. Atk, Sp. Def, and Speed rendered as animated bars.
- **Sprite gallery** — the available official sprites for each Pokémon.
- **Move explorer** — the full move list, alphabetically sorted; click a move to open a modal with its in-game description.
- **Local caching** — Pokémon and move data are stored in `localStorage` to avoid redundant API calls.
- **Responsive layout** — a collapsible menu drives the mobile experience.

## Tech Stack

- **[React 19](https://react.dev/)** — UI library (function components + hooks).
- **[Vite 8](https://vite.dev/)** — dev server and build tooling with HMR.
- **JavaScript (ES Modules)** — application logic.
- **CSS** — hand-written styling (no UI framework).
- **[PokéAPI](https://pokeapi.co/)** — Pokémon and move data source.
- **[ESLint](https://eslint.org/)** — linting, including React Hooks and React Refresh plugins.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (18+ recommended)

### Installation

```bash
npm install
```

### Development

Start the dev server with hot module replacement:

```bash
npm run dev
```

Then open the URL printed in the terminal (typically `http://localhost:5173`).

### Build

Create a production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```
pokedex/
├── public/
│   ├── pokemon/        # Static artwork for all 151 Pokémon (001–151.png)
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx    # Top bar + menu toggle
│   │   ├── SideNav.jsx   # Searchable Pokémon list
│   │   ├── PokeCard.jsx  # Main detail view (stats, sprites, moves)
│   │   ├── TypeCard.jsx  # Color-coded type badge
│   │   └── Modal.jsx     # Move description modal
│   ├── utils/
│   │   └── index.js      # Pokémon names, type colors, number helpers
│   ├── App.jsx           # Root component + shared state
│   ├── main.jsx          # App entry point
│   ├── index.css         # Global styles
│   └── App.css
├── index.html
├── vite.config.js
└── package.json
```

## Data & Caching

- Pokémon details are fetched from `https://pokeapi.co/api/v2/pokemon/{id}` the first time a Pokémon is selected, then cached under the `pokedex` key in `localStorage`.
- Move descriptions (using the `firered-leafgreen` flavor text) are fetched on click and cached under the `pokemon-moves` key.

## Credits

Pokémon data provided by [PokéAPI](https://pokeapi.co/). Pokémon and Pokémon character names are trademarks of Nintendo. This project is for educational/personal use only.
