import { getFilterValueList } from './filtersApi';

describe('getFilterValueList', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.resetAllMocks();
  });

  it('throws on HTTP error', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({}),
    } as Response);

    await expect(getFilterValueList('attribute')).rejects.toThrow('HTTP Error: 500');
  });

  it('returns correct options for xAntibody', async () => {
    const data = await getFilterValueList('xAntibody');

    expect(data).toEqual(['true', 'false']);
  });

  it('returns array', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => ({
        content: {
          name: 'Level',
          description:
            'An Evolution Stage, also referred to as Level and Generation, is the level of development a Digimon is at.',
          fields: [
            {
              id: 1,
              name: 'Baby II',
              href: 'https://digi-api.com/api/v1/level/1',
            },
            {
              id: 2,
              name: 'Adult',
              href: 'https://digi-api.com/api/v1/level/2',
            },
            {
              id: 3,
              name: 'Perfect',
              href: 'https://digi-api.com/api/v1/level/3',
            },
            {
              id: 4,
              name: 'Child',
              href: 'https://digi-api.com/api/v1/level/4',
            },
            {
              id: 5,
              name: 'Baby I',
              href: 'https://digi-api.com/api/v1/level/5',
            },
          ],
        },
        pageable: {
          currentPage: 0,
          elementsOnPage: 5,
          totalElements: 9,
          totalPages: 1,
          previousPage: '',
          nextPage: '',
        },
      }),
    } as Response);

    const data = await getFilterValueList('level');
    expect(data).toEqual(expect.any(Array));
  });

  it('returns correct data', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => ({
        content: {
          name: 'Level',
          description:
            'An Evolution Stage, also referred to as Level and Generation, is the level of development a Digimon is at.',
          fields: [
            {
              id: 1,
              name: 'Baby II',
              href: 'https://digi-api.com/api/v1/level/1',
            },
            {
              id: 2,
              name: 'Adult',
              href: 'https://digi-api.com/api/v1/level/2',
            },
            {
              id: 3,
              name: 'Perfect',
              href: 'https://digi-api.com/api/v1/level/3',
            },
            {
              id: 4,
              name: 'Child',
              href: 'https://digi-api.com/api/v1/level/4',
            },
            {
              id: 5,
              name: 'Baby I',
              href: 'https://digi-api.com/api/v1/level/5',
            },
          ],
        },
        pageable: {
          currentPage: 0,
          elementsOnPage: 5,
          totalElements: 9,
          totalPages: 1,
          previousPage: '',
          nextPage: '',
        },
      }),
    } as Response);

    const data = await getFilterValueList('level');
    expect(data).toEqual(['Baby II', 'Adult', 'Perfect', 'Child', 'Baby I']);
  });

  it('returns data from multiple pages', async () => {
    vi.mocked(fetch)
      .mockResolvedValueOnce({
        ok: true,
        json: () =>
          Promise.resolve({
            content: {
              fields: [
                { id: 1, name: 'Baby II', href: '' },
                { id: 2, name: 'Adult', href: '' },
              ],
            },
            pageable: {
              nextPage: 'https://digi-api.com/api/v1/level?page=1',
            },
          }),
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: () =>
          Promise.resolve({
            content: {
              fields: [
                { id: 3, name: 'Perfect', href: '' },
                { id: 4, name: 'Child', href: '' },
              ],
            },
            pageable: {
              nextPage: '',
            },
          }),
      } as Response);

    const data = await getFilterValueList('level');

    expect(data).toEqual(['Baby II', 'Adult', 'Perfect', 'Child']);
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});
