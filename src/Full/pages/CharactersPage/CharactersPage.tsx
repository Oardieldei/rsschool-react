import { Link, Outlet, useLocation, useSearchParams } from 'react-router-dom';
import useCatalog from '../../../hooks/useCatalog';
import DigimonCard from '../../components/DigimonCard/DigimonCard';
import Button from '../../components/Button/Button';

import './CharactersPage.css';

const CharactersPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { search } = useLocation();

  const page = Number(searchParams.get('page') || '0');
  const pageSize = 20;
  const attribute = searchParams.get('attribute') || undefined;
  const level = searchParams.get('level') || undefined;
  const xAntibody =
    searchParams.get('xAntibody') === 'true'
      ? true
      : searchParams.get('xAntibody') === 'false'
        ? false
        : undefined;
  const name = searchParams.get('name') || '';
  const exact = searchParams.get('exact') === 'true';

  const { info, isLoading, error } = useCatalog(
    page,
    pageSize,
    attribute,
    level,
    xAntibody,
    name,
    exact,
  );

  const handlePageChange = (nextPage: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);

      if (nextPage <= 0) {
        next.delete('page');
      } else {
        next.set('page', String(nextPage));
      }

      return next;
    });
  };

  return (
    <div className="characters__wrapper">
      <div>
        <p className="characters__title">Digimons</p>
        {isLoading && !error && <p>Loading...</p>}
        {!isLoading && error && <p>Error: {error}</p>}
        {info && !isLoading && !error && (
          <div className="cards_container">
            {!info.content && <p>Ничего не найдено</p>}
            {info.content &&
              info.content.length > 0 &&
              info.content.map((digimon) => (
                <Link
                  to={`/characters/${digimon.id}${search}`}
                  key={digimon.id}
                  className="characters__item"
                >
                  <DigimonCard name={digimon.name} image={digimon.image} />
                </Link>
              ))}
          </div>
        )}
        <div className="pagintaion__wrapper">
          <Button
            disabled={!info?.pageable?.previousPage}
            onClick={() => handlePageChange(page - 1)}
          >
            Prev
          </Button>
          <span>{page + 1}</span>
          <Button disabled={!info?.pageable?.nextPage} onClick={() => handlePageChange(page + 1)}>
            Next
          </Button>
        </div>
      </div>
      <Outlet />
    </div>
  );
};

export default CharactersPage;
