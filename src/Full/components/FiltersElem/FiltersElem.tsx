import { useNavigate, useSearchParams } from 'react-router-dom';
import { useFilterOptions } from '../../../hooks/useFilterOptions';

import './FiltersElem.css';

const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);

const FiltersElem = () => {
  const [searchParams] = useSearchParams();
  const { options, isLoading } = useFilterOptions();
  const navigate = useNavigate();

  const onFilterChange = (key: string) => (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    params.set('page', '1');

    navigate({
      pathname: '/characters',
      search: `?${params.toString()}`,
    });
  };

  return (
    <div className="filters__wrapper">
      <select
        disabled={isLoading}
        value={searchParams.get('attribute') || ''}
        onChange={onFilterChange('attribute')}
        id="attr"
        aria-label="Attribute"
      >
        <option value="">All Attributes</option>
        {options.attribute.map((attr) => (
          <option key={attr} value={attr}>
            {capitalize(attr)}
          </option>
        ))}
      </select>

      <select
        disabled={isLoading}
        value={searchParams.get('level') || ''}
        onChange={onFilterChange('level')}
        id="lvl"
        aria-label="Level"
      >
        <option value="">All Levels</option>
        {options.level.map((lvl) => (
          <option key={lvl} value={lvl}>
            {capitalize(lvl)}
          </option>
        ))}
      </select>

      <select
        value={searchParams.get('xAntibody') || ''}
        onChange={onFilterChange('xAntibody')}
        id="xanti"
        aria-label="X-Antibody"
      >
        <option value="">X-Antibody (All)</option>
        {options.xAntibody.map((val) => (
          <option key={val} value={val}>
            {val === 'true' ? 'Yes' : 'No'}
          </option>
        ))}
      </select>
    </div>
  );
};

export default FiltersElem;
