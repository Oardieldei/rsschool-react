import { useParams } from 'react-router-dom';

const CharacterPage = () => {
  const { characterId } = useParams();

  if (!characterId) {
    return <p>Wrong character</p>;
  }

  return <p>Character id is {characterId}</p>;
};

export default CharacterPage;
