import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { getParty } from "../api";

function GroupDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [group, setGroup] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchGroupDetail() {
            setLoading(true);
            try {
                const data = await getParty(id);
                setGroup(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }
        fetchGroupDetail();
    }, [id]);

    if (loading) return <p className="loading">Chargement du groupe...</p>;
    if (error) return <p className="error">Erreur : {error}</p>;
    if (!group) return <p className="error">Groupe introuvable.</p>;

    return (
        <div className="group-detail">
            <button onClick={() => navigate(-1)} className="mb-3">← Retour</button>
            
            <h1>{group.name}</h1>
            
            <div className="group-description">
                <p><strong>Description :</strong></p>
                <p>{group.description || "Aucune description disponible."}</p>
            </div>

            <div className="group-description">
                <p><strong>Places disponibles :</strong> <span className="group-places">{group.places}</span></p>
            </div>

            <div className="group-members">
                <h2>Membres du groupe</h2>
                {group.characters && group.characters.length > 0 ? (
                    <ul className="members-list">
                        {group.characters.map((char) => (
                            <li key={char.id}>
                                <Link to={`/characters/${char.id}`}>
                                    {char.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className="text-muted">Ce groupe ne contient encore aucun membre.</p>
                )}
            </div>
        </div>
    );
}

export default GroupDetail;