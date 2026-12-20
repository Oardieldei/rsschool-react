import { useEffect, useState } from 'react';
import { getFilterValueList } from '../api/filtersApi';

export function useFilterOptions() {
  const [options, setOptions] = useState<{
    attribute: string[];
    level: string[];
    xAntibody: string[];
  }>({
    attribute: [],
    level: [],
    xAntibody: ['true', 'false'],
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    async function loadOptions() {
      try {
        const [attribute, level] = await Promise.all([
          getFilterValueList('attribute'),
          getFilterValueList('level'),
        ]);

        if (!ignore) {
          setOptions({
            attribute,
            level,
            xAntibody: ['true', 'false'],
          });
        }
      } catch (err) {
        console.error('Filter update failed:', err);
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    loadOptions();
    return () => {
      ignore = true;
    };
  }, []);

  return { options, isLoading };
}
