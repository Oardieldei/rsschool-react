import { useEffect, useState } from 'react';
import { getCatalogData } from '../api/catalogApi';
import type { CharactersList } from '../interfaces/CharactersList';

const useCatalog = (
  page: number,
  pageSize: number,
  attribute?: string,
  level?: string,
  xAntibody?: boolean,
  name: string = '',
  exact: boolean = false,
) => {
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<CharactersList | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    async function loadCatalog() {
      setError(null);
      setInfo(null);
      setIsLoading(true);
      try {
        const data = await getCatalogData(
          page,
          pageSize,
          { attribute, level, xAntibody },
          name,
          exact,
        );

        if (!ignore) {
          setError(null);
          setInfo(data);
        }
      } catch (err) {
        if (!ignore) {
          const message = err instanceof Error ? err.message : 'Unknown error';
          setError(message);
          setInfo(null);
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    loadCatalog();

    return () => {
      ignore = true;
    };
  }, [page, pageSize, attribute, level, xAntibody, name, exact]);

  return { info, isLoading, error };
};

export default useCatalog;
