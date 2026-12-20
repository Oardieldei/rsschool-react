import type { DigimonDescription } from '../../../interfaces/DigimonDescription';

interface Props {
  descriptions: DigimonDescription[];
}

const DigimonDescriptionElem = (props: Props) => {
  const { descriptions } = props;

  const rightLanguage = descriptions.find((elem) => {
    return elem.language === 'en_us';
  });

  const text = rightLanguage ? rightLanguage.description : 'No description';
  return <p>{text}</p>;
};

export default DigimonDescriptionElem;
