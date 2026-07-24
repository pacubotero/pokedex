import { first151Pokemon, getFullPokedexNumber } from "../utils";
import { useState } from "react";

export default function SideNav(props) {
    const {
        selectedPokemon,
        setSelectedPokemon,
        handleCloseMenu,
        showSideMenu,
    } = props;

    const [searchValue, setSearchValue] = useState("");

    // Match the search text against either the Pokédex number or the name
    const filteredPokemon = first151Pokemon.filter((pokemon, pokemonIndex) => {
        if (getFullPokedexNumber(pokemonIndex).includes(searchValue)) {
            return true;
        }
        if (pokemon.toLowerCase().includes(searchValue.toLowerCase())) {
            return true;
        }
        return false;
    });

    return (
        <nav className={showSideMenu ? "open" : ""}>
            <div className={"header" + (showSideMenu ? " open" : "")}>
                <button onClick={handleCloseMenu} className="open-nav-button">
                    <i className="fa-solid fa-arrow-left-long"></i>
                </button>
                <h1 className="text-gradient">Pokédex</h1>
            </div>
            <input
                value={searchValue}
                onChange={(e) => {
                    setSearchValue(e.target.value);
                }}
                placeholder="Search a Pokémon 🔍"
            />
            {filteredPokemon.map((pokemon) => {
                // Filtering changes positions, so recover the index in the full list
                const truePokedexNumber = first151Pokemon.indexOf(pokemon);
                return (
                    <button
                        onClick={() => {
                            setSelectedPokemon(truePokedexNumber);
                            handleCloseMenu();
                        }}
                        key={truePokedexNumber}
                        className={
                            "nav-card " +
                            (truePokedexNumber === selectedPokemon
                                ? "nav-card-selected"
                                : "")
                        }
                    >
                        <p>{getFullPokedexNumber(truePokedexNumber)}</p>
                        <p>{pokemon}</p>
                    </button>
                );
            })}
        </nav>
    );
}
