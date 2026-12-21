interface CharacterSubInfoProps {
  title:
    | 'Levels'
    | 'Types'
    | 'Attributes'
    | 'Skills'
    | 'Fields'
    | 'Prior evolutions'
    | 'Next evolutions';
  data: {
    id: number;
    level?: string;
    type?: string;
    attribute?: string;
    field?: string;
    image?: string;
    skill?: string;
    translation?: string;
    digimon?: string;
    condition?: string;
    url?: string;
  }[];
}

const CharacterSubInfo = (props: CharacterSubInfoProps) => {
  const { title, data } = props;

  if (data.some((item) => item.level || item.type || item.attribute || item.skill)) {
    return (
      <div className="character__sub_info__text">
        <p className="character__sub_info__title">{`${title}:`}</p>
        <div className="character__sub_info__text__items">
          {data.map((item) => (
            <span className="character__sub_info__text__item" key={item.id}>
              {item.level || item.type || item.attribute || item.skill}
            </span>
          ))}
        </div>
      </div>
    );
  }

  if (title === 'Fields') {
    return (
      <div className="character__sub_info__text-img">
        <p className="character__sub_info__title">{`${title}:`}</p>
        <div className="character__sub_info__text-img__items">
          {data.map((item) => (
            <div className="character__sub_info__text-img__item__wrapper" key={item.id}>
              <img
                src={`${item.image}`}
                alt={`Field ${item.field}`}
                className="character__sub_info__text-img__item__image"
              />
              <span className="character__sub_info__text-img__item">{item.field}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (title.includes('evolutions')) {
    return (
      <div className="character__sub_info__text-img">
        <p className="character__sub_info__title">{`${title}:`}</p>
        <div className="character__sub_info__text-img__items">
          {data.map((item) => (
            <div className="character__sub_info__text-img__item__wrapper" key={item.id}>
              <img
                src={`${item.image}`}
                alt={`Digimon ${item.digimon}`}
                className="character__sub_info__text-img__item__image"
              />
              <span className="character__sub_info__text-img__item">{item.digimon}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return <p>Unknown error</p>;
};

export default CharacterSubInfo;
