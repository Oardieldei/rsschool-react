import { useLocation, useNavigate, useParams } from 'react-router-dom';
import useCharacter from '../../../../hooks/useCharacter';
import Button from '../../../components/Button/Button';
import CharacterSubInfo from '../../../components/CharacterSubInfo/CharacterSubInfo';
import DigimonDescriptionElem from '../../../components/DigimonDescriptionElem/DigimonDescriptionElem';

import './CharacterPage.css';

const CharacterPage = () => {
  const { characterId } = useParams();
  const navigate = useNavigate();
  const { search } = useLocation();

  const { info, isLoading, error } = useCharacter(characterId);

  const handleClose = () => {
    navigate(`/characters${search}`);
  };

  return (
    <div className="character__fullinfo">
      <Button
        onClick={() => {
          handleClose();
        }}
        className="character__close_btn"
      >
        ✖
      </Button>
      {isLoading && !error && <p>Loading...</p>}
      {!isLoading && error && <p>Error: {error}</p>}
      {info && !isLoading && !error && (
        <div>
          <img src={info.images[0]?.href} alt={`Digimon ${info.name}`} />
          <p className="character__title">{`${info.name} (${info.releaseDate})`}</p>
          <DigimonDescriptionElem descriptions={info.descriptions} />
          <p>{`X-Antibody: ${info.xAntibody}`}</p>
          <CharacterSubInfo title={'Levels'} data={info.levels} />
          <CharacterSubInfo title={'Types'} data={info.types} />
          <CharacterSubInfo title={'Attributes'} data={info.attributes} />
          <CharacterSubInfo title={'Skills'} data={info.skills} />
          <CharacterSubInfo title={'Fields'} data={info.fields} />
          <CharacterSubInfo title={'Prior evolutions'} data={info.priorEvolutions} />
          <CharacterSubInfo title={'Next evolutions'} data={info.nextEvolutions} />
        </div>
      )}
    </div>
  );
};

export default CharacterPage;
