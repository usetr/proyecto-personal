type Character = {
  id: number;
  name: string;
  image: string;
  status: string;
  species: string;
};

type Props = {
  character: Character;
};

function CharacterCard({ character }: Props) {
  return (
    <div className="card">
      <img src={character.image} alt={character.name} width="150" />
      <h3>{character.name}</h3>
      <p>Status: {character.status}</p>
      <p>Species: {character.species}</p>
    </div>
  );
}

export default CharacterCard;