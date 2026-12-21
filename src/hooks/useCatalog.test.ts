import { renderHook, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';

import useCatalog from './useCatalog';
import { getCatalogData } from '../api/catalogApi';
import type { CharactersList } from '../interfaces/CharactersList';

vi.mock('../api/catalogApi', () => ({
  getCatalogData: vi.fn(),
}));

const mockData = {
  content: [],
  pageable: {
    currentPage: 0,
    elementsOnPage: 0,
    totalElements: 0,
    totalPages: 0,
    previousPage: '',
    nextPage: '',
  },
} satisfies CharactersList;

describe('useCatalog', () => {
  beforeEach(() => {
    vi.mocked(getCatalogData).mockReset();
  });

  it('loads catalog successfully', async () => {
    vi.mocked(getCatalogData).mockResolvedValue(mockData);

    const { result } = renderHook(() => useCatalog(0, 15));

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.info).toEqual(mockData);
    expect(result.current.error).toBe(null);
  });

  it('throws handles error', async () => {
    vi.mocked(getCatalogData).mockRejectedValue(new Error('Unknown error..'));

    const { result } = renderHook(() => useCatalog(0, 15));

    await waitFor(() => {
      expect(result.current.error).toBe('Unknown error..');
    });

    expect(result.current.info).toBeNull();
    expect(result.current.isLoading).toBe(false);
  });

  it('calls getCatalogData with correct parameters', async () => {
    vi.mocked(getCatalogData).mockResolvedValue(mockData);

    const { result } = renderHook(() =>
      useCatalog(2, 20, 'virus', 'ultimate', true, 'Agumon', true),
    );

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(getCatalogData).toHaveBeenCalledWith(
      2,
      20,
      {
        attribute: 'virus',
        level: 'ultimate',
        xAntibody: true,
      },
      'Agumon',
      true,
    );
  });
});
