import type { CharactersList } from '../interfaces/CharactersList';
import type { FiltersList } from '../interfaces/FiltersList';

export async function getCatalogData(
  page: number,
  pageSize: number,
  filters: FiltersList = {},
  name: string = '',
  exact: boolean = false,
): Promise<CharactersList> {
  const params = new URLSearchParams({
    page: String(page),
    pageSize: String(pageSize),
  });

  if (name.trim()) params.append('name', name.trim());
  if (exact) params.append('exact', 'true');
  if (filters.attribute) params.append('attribute', filters.attribute);
  if (filters.level) params.append('level', filters.level);
  if (filters.xAntibody !== undefined) params.append('xAntibody', String(filters.xAntibody));

  const url = `https://digi-api.com/api/v1/digimon?${params.toString()}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
  }

  return response.json();
}
