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

  const category = searchParams.get('filter');

  const filteredProducts = category
    ? products.filter((item) => item.category === category)
    : products;

  const pagesCount = Math.ceil(filteredProducts.length / itemsPerPage);
  const categories =
    !isLoading && !error ? ['all', ...new Set(products.map((item) => item.category))] : [];

  const requestedPage = Number(searchParams.get('page'));
  const page =
    Number.isInteger(requestedPage) && requestedPage >= 1 && requestedPage <= pagesCount
      ? requestedPage
      : 1;

  const changePage = (newPage: number) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      next.set('page', String(newPage));

      return next;
    });
  };

  useEffect(() => {
    if (isLoading || error || pagesCount === 0) return;

    if (searchParams.get('page') !== String(page)) {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.set('page', String(page));
      setSearchParams(nextParams, { replace: true });
    }
  }, [isLoading, error, pagesCount, page, searchParams, setSearchParams]);

  const slicedProducts = filteredProducts.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <>
      {isLoading && <p>Loading...</p>}
      {!isLoading && error && <p>{`Error! ${error}`}</p>}
      {!isLoading && !error && products && (
        <div className="catalog__wrapper">
          <Filters categories={categories} />
          <ProductList products={slicedProducts} />
          <Pagination pages={pagesCount} changePage={changePage} />
        </div>
      )}
    </>
  );
};
