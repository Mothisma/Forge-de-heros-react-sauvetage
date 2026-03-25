import {Link} from "react-router-dom";

function CharacterCard({character}) {
    return (
        <Link to={`/characters/${character.id}`} className="character-card">
            {character.image && (
                <img src={`http://localhost:8000/uploads/images/characters/${character.image}`} alt={character.name} className="character-image"/>
            )}
            <h3 className="character-name">{character?.name}</h3>
            <p className="character-class">Classe : {character?.class?.name}</p>
            <p className="character-class">Race : {character?.race?.name}</p>
            <p className="character-class">Niveau : {character?.level}</p>
        </Link>
    );
}

export default CharacterCard;
