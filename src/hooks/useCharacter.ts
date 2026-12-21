import { useEffect, useState } from 'react';
import { getCharacter } from '../api/characterApi';
import type { Character } from '../interfaces/Character';

const useCharacter = (characterId: string | undefined) => {
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<Character | null>(null);
  const isLoading = info === null && error === null;

  useEffect(() => {
    let ignore = false;

    async function loadCharacter() {
      setInfo(null);
      try {
        if (!characterId) throw new Error('Wrong character');

        const data = await getCharacter(characterId);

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
      }
    }

    loadCharacter();

    return () => {
      ignore = true;
    };
  }, [characterId]);

  return { info, isLoading, error };
};

export default useCharacter;
