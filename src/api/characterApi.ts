import type { Character } from '../interfaces/Character';

export async function getCharacter(characterId: string): Promise<Character> {
  const url = `https://digi-api.com/api/v1/digimon/${characterId}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  return response.json();
}
