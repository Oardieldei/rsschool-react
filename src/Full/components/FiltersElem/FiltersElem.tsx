import { useSearchParams } from 'react-router-dom';
import { useFilterOptions } from '../../../hooks/useFilterOptions';

import './FiltersElem.css';

const capitalize = (str: string) => str.charAt(0).toUpperCase() + str.slice(1);

const FiltersElem = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { options, isLoading } = useFilterOptions();

  const onFilterChange = (key: string) => (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSearchParams((prev) => {
      if (value) {
        prev.set(key, value);
      } else {
        prev.delete(key);
      }
      prev.set('page', '0');
      return prev;
    });
  };

  return (
    <div className="filters__wrapper">
      <select
        disabled={isLoading}
        value={searchParams.get('attribute') || ''}
        onChange={onFilterChange('attribute')}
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
      >
        <option value="">All Levels</option>
        {options.level.map((lvl) => (
          <option key={lvl} value={lvl}>
            {capitalize(lvl)}
          </option>
        ))}
      </select>

      <select value={searchParams.get('xAntibody') || ''} onChange={onFilterChange('xAntibody')}>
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
