import { useSearchParams } from 'react-router-dom';
import { useAppSelector } from '../../../store/hooks';
import { Filters } from './Filters/Filters';
import { Pagination } from './Pagination/Pagination';
import { ProductList } from './ProductList/ProductList';
import { useEffect } from 'react';

const itemsPerPage = 6;

export const Catalog = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const { items: products, isLoading, error } = useAppSelector((state) => state.products);

  const pagesCount = Math.ceil(products.length / itemsPerPage);
  const categories = ['all', ...new Set(products.map((item) => item.category))];

  const requestedPage = Number(searchParams.get('page'));
  const page =
    Number.isInteger(requestedPage) && requestedPage >= 1 && requestedPage <= pagesCount
      ? requestedPage
      : 1;

  useEffect(() => {
    if (searchParams.get('page') !== String(page)) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.set('page', String(page));
      setSearchParams(nextParams, { replace: true });
    }
  }, [page, searchParams, setSearchParams]);

  const changePage = (newPage: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('page', String(newPage));

      return next;
    });
  };

  return (
    <>
      {isLoading && <p>Loading...</p>}
      {!isLoading && error && <p>{`Error! ${error}`}</p>}
      {products && (
        <div className="catalog__wrapper">
          <Filters categories={categories} />
          <ProductList />
          <Pagination pages={pagesCount} changePage={changePage} />
        </div>
      )}
    </>
  );
};
