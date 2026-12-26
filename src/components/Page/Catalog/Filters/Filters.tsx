import { useNavigate, useSearchParams } from 'react-router-dom';
import { FilterItem } from './FilterItem/FilterItem';

type FilterProps = {
  categories: string[];
};

export const Filters = (props: FilterProps) => {
  const { categories } = props;

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const onFilterClick = (value: string) => () => {
    const params = new URLSearchParams(searchParams);
    const key = 'filter';

    if (value !== 'all') {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    params.set('page', '1');

    navigate({
      pathname: '/',
      search: `?${params.toString()}`,
    });
  };

  return (
    <div className="catalog__filters">
      {categories.map((filterName) => (
        <FilterItem value={filterName} changeFilter={onFilterClick} key={`${filterName}key`} />
      ))}
    </div>
  );
};
