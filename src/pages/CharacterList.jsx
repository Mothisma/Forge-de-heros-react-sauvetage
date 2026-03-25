import { useEffect, useState } from "react";
import { getCharacters, getRaces, getClasses } from "../api";
import CharacterCard from "../components/CharacterCard";

function CharacterList({onSelectCharacter}) {
    const [characters, setCharacters] = useState([]);
	const [races, setRaces] = useState([]);
	const [classes, setClasses] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(null);
	const [filters, setFilters] = useState({ name: "", race: "", class: "" });
	const [sort, setSort] = useState({ by: "name", order: "asc" });

    useEffect(() => {
        async function fetchData() {
            try {
                setLoading(true);
                const [charactersData, racesData, classesData] = await Promise.all([
                    getCharacters(),
                    getRaces(),
                    getClasses()
                ]);
                setCharacters(charactersData);
                setRaces(racesData);
                setClasses(classesData);
            } catch (err) {
                setError("Failed to load data");
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const handleSortChange = (e) => {
        const { value } = e.target;
        setSort((prev) => ({ ...prev, by: value, order: prev.order === value ? (prev.order === "asc" ? "desc" : "asc") : "asc", 
        }));
    };

    const filteredCharacters = characters
        .filter(c => c.name.toLowerCase().includes(filters.name.toLowerCase()) && 
				(filters.race ? c.race.id === parseInt(filters.race) : true) &&
				(filters.class ? c.class.id === parseInt(filters.class) : true)
    )
        .sort((a, b) => {
			const aValue = sort.by === "level" ? a.level : a.name.toLowerCase();
			const bValue = sort.by === "level" ? b.level : b.name.toLowerCase();
			if (aValue < bValue) return sort.order === "asc" ? -1 : 1;
			if (aValue > bValue) return sort.order === "asc" ? 1 : -1;
			return 0;
		});

    if (loading) return <p>Chargement...</p>;
	if (error) return <p style={{ color: "red" }}>{error}</p>;

    return (
        <div>
            <div className="filters-section">
                <h3>Filtrer les personnages</h3>
                <div className="filters-group">
                    <div className="form-group">
                        <input
                            type="text"
                            name="name"
                            placeholder="Filtrer par nom..."
                            value={filters.name}
                            onChange={handleFilterChange}
                        />
                    </div>
                    <div className="form-group">
                        <select
                            name="race"
                            value={filters.race}
                            onChange={handleFilterChange}
                        >
                            <option value="">Toutes les races</option>
                            {races.map((race) => (
                                <option key={race.id} value={race.id}>
                                    {race.name}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <select
                            name="class"
                            value={filters.class}
                            onChange={handleFilterChange}
                        >
                            <option value="">Toutes les classes</option>
                            {classes.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.name}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                
                <div className="sort-group">
                    <label>Trier par :</label>
                    <select
                        onChange={handleSortChange}
                        value={sort.by}
                    >
                        <option value="name">Nom</option>
                        <option value="level">Niveau</option>
                    </select>
                    <button
                        onClick={() =>
                            setSort((prev) => ({
                                ...prev,
                                order: prev.order === "asc" ? "desc" : "asc",
                            }))
                        }
                    >
                        {sort.order === "asc" ? "Croissant ↓" : "Décroissant ↑"}
                    </button>
                </div>
            </div>

            {filteredCharacters.length > 0 ? (
                <div className="character-list">
                    {filteredCharacters.map((char) => (
                        <CharacterCard
                            key={char.id}
                            character={char}
                            onSelect={onSelectCharacter}
                        />
                    ))}
                </div>
            ) : (
                <p className="text-center mt-4">Aucun personnage ne correspond à votre recherche.</p>
            )}
        </div>
    );
}

export default CharacterList;