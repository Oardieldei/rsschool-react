interface DigimonCardProps {
  name: string;
  image: string;
}

const DigimonCard = (props: DigimonCardProps) => {
  const { name, image } = props;

  return (
    <div className="character__card">
      <div className="character__image_wrapper">
        <img src={image} alt={`Digimon ${name}`} className="character__image" />
      </div>
      <p className="character__name">{name}</p>
    </div>
  );
};

export default DigimonCard;
