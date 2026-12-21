import { renderHook, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';

import { getFilterValueList } from '../api/filtersApi';
import { useFilterOptions } from './useFilterOptions';

vi.mock('../api/filtersApi', () => ({
  getFilterValueList: vi.fn(),
}));

const mockAttributeData: string[] = ['Virus', 'Data', 'Vaccine'];
const mockLevelData: string[] = ['Child', 'Adult', 'Perfect'];

describe('useFilterOptions', () => {
  beforeEach(() => {
    vi.mocked(getFilterValueList).mockReset();
  });

  it('loads data successfully', async () => {
    vi.mocked(getFilterValueList)
      .mockResolvedValueOnce(mockAttributeData)
      .mockResolvedValueOnce(mockLevelData);

    const { result } = renderHook(() => useFilterOptions());

    expect(result.current.isLoading).toBe(true);

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(result.current.options.attribute).toEqual(mockAttributeData);
    expect(result.current.options.level).toEqual(mockLevelData);
  });

  it('calls getFilterValueList with correct parameter', async () => {
    vi.mocked(getFilterValueList)
      .mockResolvedValueOnce(mockAttributeData)
      .mockResolvedValueOnce(mockLevelData);

    const { result } = renderHook(() => useFilterOptions());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });

    expect(getFilterValueList).toHaveBeenCalledWith('attribute');
  });
});
