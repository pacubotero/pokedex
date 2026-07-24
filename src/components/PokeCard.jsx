import { useEffect, useState } from "react";
import { getPokedexNumber, getFullPokedexNumber } from "../utils";
import TypeCard from "./TypeCard";
import Modal from "./Modal";

const MAX_STAT = 200;
const STAT_LABELS = {
    hp: "HP",
    attack: "Attack",
    defense: "Defense",
    "special-attack": "Sp. Atk",
    "special-defense": "Sp. Def",
    speed: "Speed",
};

export default function PokeCard(props) {
    const { selectedPokemon } = props;
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [skill, setSkill] = useState(null);
    const [loadingSkill, setLoadingSkill] = useState(false);

    const { name, stats, types, moves, sprites } = data || {};

    const imgList = Object.keys(sprites || {}).filter((val) => {
        if (!sprites[val]) {
            return false;
        }
        if (["versions", "other"].includes(val)) {
            return false;
        }
        return true;
    });

    async function fetchMoveData(move, moveUrl) {
        if (loadingSkill || !localStorage || !moveUrl) {
            return;
        }

        // Serve from the localStorage cache if we've already looked up this move
        let c = {};
        if (localStorage.getItem("pokemon-moves")) {
            c = JSON.parse(localStorage.getItem("pokemon-moves"));
        }

        if (move in c) {
            setSkill(c[move]);
            return;
        }

        try {
            setLoadingSkill(true);
            const res = await fetch(moveUrl);
            const moveData = await res.json();

            const description = moveData?.flavor_text_entries.filter((val) => {
                return val.version_group.name === "firered-leafgreen";
            })[0]?.flavor_text;

            const skillData = {
                name: move,
                description,
            };
            setSkill(skillData);
            c[move] = skillData;
            localStorage.setItem("pokemon-moves", JSON.stringify(c));
        } catch (err) {
            console.log(err);
        } finally {
            setLoadingSkill(false);
        }
    }

    useEffect(() => {
        if (!localStorage) return;

        let ignore = false;

        async function loadPokemon() {
            // Load any cached Pokédex data from localStorage
            let cache = {};
            if (localStorage.getItem("pokedex")) {
                cache = JSON.parse(localStorage.getItem("pokedex"));
            }

            // Serve from cache when we have it, otherwise fall through to the API
            if (selectedPokemon in cache) {
                if (!ignore) setData(cache[selectedPokemon]);
                return;
            }

            // Cache miss — fetch from the API
            setLoading(true);
            try {
                const baseUrl = "https://pokeapi.co/api/v2/";
                const suffix = "pokemon/" + getPokedexNumber(selectedPokemon);
                const res = await fetch(baseUrl + suffix);
                const pokemonData = await res.json();
                if (ignore) return;
                setData(pokemonData);
                cache[selectedPokemon] = pokemonData;
                localStorage.setItem("pokedex", JSON.stringify(cache));
            } catch (err) {
                console.log(err.message);
            } finally {
                if (!ignore) setLoading(false);
            }
        }

        loadPokemon();
        return () => {
            ignore = true;
        };
    }, [selectedPokemon]);

    if (loading || !data) {
        return (
            <div className="loading">
                <h3>Loading...</h3>
            </div>
        );
    }

    return (
        <div className="poke-card">
            {skill && (
                <Modal
                    handleCloseModal={() => {
                        setSkill(null);
                    }}
                >
                    <div>
                        <h6>Name</h6>
                        <h2 className="skill-name">
                            {skill.name.replaceAll("-", " ")}
                        </h2>
                    </div>
                    <div>
                        <h6>Description</h6>
                        <p>{skill.description}</p>
                    </div>
                </Modal>
            )}
            <div>
                <h4>#{getFullPokedexNumber(selectedPokemon)}</h4>
                <h2>{name}</h2>
            </div>
            <div className="type-container">
                {types.map((typeObj, typeIndex) => {
                    return (
                        <TypeCard key={typeIndex} type={typeObj?.type?.name} />
                    );
                })}
            </div>
            <img
                className="default-img"
                src={
                    "/pokemon/" + getFullPokedexNumber(selectedPokemon) + ".png"
                }
                alt={`${name}-large-img`}
            />
            <div className="img-container">
                {imgList.map((spriteUrl, spriteIndex) => {
                    const imgUrl = sprites[spriteUrl];
                    return (
                        <img
                            key={spriteIndex}
                            src={imgUrl}
                            alt={`${name}-img-${spriteUrl}`}
                        />
                    );
                })}
            </div>
            <h3>Stats</h3>
            <div className="stats-card">
                {stats.map((statObj, statIndex) => {
                    const { stat, base_stat } = statObj;
                    return (
                        <div key={statIndex} className="stat-item">
                            <div className="stat-item-header">
                                <p>
                                    {STAT_LABELS[stat?.name] ??
                                        stat?.name.replaceAll("-", " ")}
                                </p>
                                <h4>{base_stat}</h4>
                            </div>
                            <div className="stat-bar">
                                <div
                                    className="stat-bar-fill"
                                    style={{
                                        width: `${Math.min(
                                            100,
                                            (base_stat / MAX_STAT) * 100,
                                        )}%`,
                                    }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
            <h3>Moves</h3>
            <div className="pokemon-move-grid">
                {moves
                    .toSorted((a, b) =>
                        a?.move?.name.localeCompare(b?.move?.name),
                    )
                    .map((moveObj, moveIndex) => {
                        return (
                            <button
                                className="button-card pokemon-move"
                                key={moveIndex}
                                onClick={() => {
                                    fetchMoveData(
                                        moveObj?.move?.name,
                                        moveObj?.move?.url,
                                    );
                                }}
                            >
                                <p>
                                    {moveObj?.move?.name.replaceAll("-", " ")}
                                </p>
                            </button>
                        );
                    })}
            </div>
        </div>
    );
}
