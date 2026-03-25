import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; 
import { getParties } from "../api";

function GroupList() {
    const [groups, setGroups] = useState([]); 
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [onlyAvailable, setOnlyAvailable] = useState(false);

    useEffect(() => {
        async function fetchGroups() {
            try {
                const data = await getParties();
                setGroups(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchGroups();
    }, []);

    if (loading) return <p className="loading">Chargement des groupes...</p>;
    if (error) return <p className="error">Erreur : {error}</p>;

    const displayedGroups = onlyAvailable 
        ? groups.filter(g => g.places > 0) 
        : groups;

    return (
        <div>
            <h1>Liste des groupes</h1>
            
            <div className="filters-section mb-4">
                <label>
                    <input 
                        type="checkbox" 
                        checked={onlyAvailable} 
                        onChange={(e) => setOnlyAvailable(e.target.checked)} 
                    />
                    <span className="ml-2">Afficher uniquement les groupes avec des places disponibles</span>
                </label>
            </div>

            <div className="group-list">
                {displayedGroups.length === 0 ? (
                    <p className="text-center mt-4">Aucun groupe trouvé.</p>
                ) : (
                    displayedGroups.map((group) => (
                        <Link to={`/groups/${group.id}`} key={group.id} className="group-card">
                            <h3>{group.name}</h3>
                            <p>Places disponibles : <span className="group-places">{group.places}</span></p>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
}

export default GroupList;
