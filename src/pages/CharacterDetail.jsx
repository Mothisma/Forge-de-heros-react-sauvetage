import { useEffect, useState } from "react";
import { useParams, useNavigate,Link } from "react-router-dom";
import { getCharacter, getClass } from "../api";

function CharacterDetail() {
    const [character, setCharacter] = useState(null);
    const [characterClass, setCharacterClass] = useState(null);
    const [loading, setLoading] = useState(true);
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchCharacterData() {
            setLoading(true);
            try {
                const characterData = await getCharacter(id);
                setCharacter(characterData);

                if (characterData.class && characterData.class.id) {
                    const classData = await getClass(characterData.class.id);
                    setCharacterClass(classData);
                }
            } catch (error) {
                console.error("Erreur lors de la récupération des données du personnage:", error);
                setCharacter(null);
            }
            setLoading(false);
        }
        fetchCharacterData();

    }, [id]);

    if (loading) {
        return <div className="loading">Chargement du personnage...</div>;
    }

    if (!character) {
        return <div className="error">Personnage non trouvé.</div>;
    }

    return (
        <div className="character-detail">
            <button onClick={() => navigate(-1)} className="mb-3">← Retour</button>
            
            {character.name && <h1>{character.name}</h1>}
            
            <div className="character-detail-header">
                {character.image && (
                    <div className="character-detail-image">
                        <img 
                            src={`http://localhost:8080/uploads/images/characters/${character.image}`} 
                            alt={character.name} 
                        />
                    </div>
                )}
                
                <div className="character-detail-info">
                    {characterClass && <p><strong>Classe :</strong> {character.class.name}</p>}
                    {character.race && <p><strong>Race :</strong> {character.race}</p>}
                    {character.level && <p><strong>Niveau :</strong> {character.level}</p>}
                </div>
            </div>

            {characterClass?.skills?.length > 0 && (
                <div className="skills-section">
                    <h2>Compétences</h2>
                    <div className="skills-list">
                        {characterClass.skills.map((skill) => (
                            <div key={skill.id} className="skill-item">
                                {skill.name}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {(character?.parties?.length > 0 || character?.groups?.length > 0 || character?.party || character?.group) && (
                <div className="group-members">
                    <h2>Groupes</h2>
                    <ul className="members-list">
                        {(character.parties || character.groups || [character.party || character.group].filter(Boolean)).map((group, index) => (
                            <li key={group.id || index}>
                                <Link to={`/groups/${group.id}`}>
                                    {group.name || `Groupe ${group.id}`}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <div className="stats-section">
                <h2>Statistiques</h2>
                <div className="stats-grid">
                    {Object.entries({
                        Force: character.strength,
                        Dextérité: character.dexterity,
                        Constitution: character.constitution,
                        Intelligence: character.inteligence,
                        Sagesse: character.wisdom,
                        Charisme: character.charisma,
                    }).map(([stat, value]) => (
                        <div key={stat} className="stat-item">
                            <label htmlFor={`${stat}-progress`}>{stat}: {value}</label>
                            <progress id={`${stat}-progress`} value={value} max={15} />
                        </div>
                    ))} 
                </div>
            </div>
        </div>
    );

}

export default CharacterDetail;