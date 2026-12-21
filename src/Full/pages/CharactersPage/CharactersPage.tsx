import { Link, Outlet, useLocation, useSearchParams } from 'react-router-dom';
import { useEffect } from 'react';
import useCatalog from '../../../hooks/useCatalog';
import DigimonCard from '../../components/DigimonCard/DigimonCard';
import Button from '../../components/Button/Button';

import './CharactersPage.css';

const CharactersPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { search } = useLocation();

  const requestedPage = Number(searchParams.get('page'));
  const page = Number.isInteger(requestedPage) && requestedPage >= 1 ? requestedPage : 1;
  const apiPage = page - 1;

  useEffect(() => {
    if (searchParams.get('page') !== String(page)) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.set('page', String(page));
      setSearchParams(nextParams, { replace: true });
    }
  }, [page, searchParams, setSearchParams]);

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
    apiPage,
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
      next.set('page', String(Math.max(1, nextPage)));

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
          <span>{page}</span>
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
