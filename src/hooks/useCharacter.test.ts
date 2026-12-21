import { renderHook, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';

import { getCharacter } from '../api/characterApi';
import type { Character } from '../interfaces/Character';
import useCharacter from './useCharacter';

vi.mock('../api/characterApi', () => ({
  getCharacter: vi.fn(),
}));

const mockData = {
  id: 0,
  name: '',
  xAntibody: false,
  images: [],
  levels: [],
  types: [],
  attributes: [],
  fields: [],
  releaseDate: '',
  descriptions: [],
  skills: [],
  priorEvolutions: [],
  nextEvolutions: [],
} satisfies Character;

describe('useCharacter', () => {
  beforeEach(() => {
    vi.mocked(getCharacter).mockReset();
  });

  it('loads data successfully', async () => {
    vi.mocked(getCharacter).mockResolvedValue(mockData);

    const { result } = renderHook(() => useCharacter('1'));

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.info).toEqual(mockData);
    expect(result.current.error).toBe(null);
  });

  it('throws handles error', async () => {
    vi.mocked(getCharacter).mockRejectedValue(new Error('Unknown error..'));

    const { result } = renderHook(() => useCharacter('1'));

    await waitFor(() => {
      expect(result.current.error).toBe('Unknown error..');
    });

    expect(result.current.info).toBeNull();
    expect(result.current.isLoading).toBe(false);
  });

  it('calls getCharacter with correct parameter', async () => {
    vi.mocked(getCharacter).mockResolvedValue(mockData);

    const { result } = renderHook(() => useCharacter('1'));

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(getCharacter).toHaveBeenCalledWith('1');
  });
});
