import { getCatalogData } from './catalogApi';

describe('getCatalogData', () => {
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

    await expect(getCatalogData(0, 10)).rejects.toThrow('HTTP Error: 500');
  });

  it('returns parsed data', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => ({
        content: [
          {
            id: 1,
            name: 'Agumon',
            href: 'https://digi-api.com/api/v1/digimon/1',
            image: 'https://digi-api.com/images/digimon/w/Agumon.png',
          },
          {
            id: 2,
            name: 'Airdramon',
            href: 'https://digi-api.com/api/v1/digimon/2',
            image: 'https://digi-api.com/images/digimon/w/Airdramon.png',
          },
        ],
        pageable: {
          currentPage: 0,
          elementsOnPage: 15,
          totalElements: 1488,
          totalPages: 99,
          previousPage: '',
          nextPage: 'https://digi-api.com/api/v1/digimon?field=Unknown&page=1&pageSize=15',
        },
      }),
    } as Response);

    const data = await getCatalogData(0, 2);
    expect(data.content?.[0].name).toBe('Agumon');
    expect(data.content?.[1].id).toBe(2);
  });

  it('returns correct data pageable', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => ({
        content: [
          {
            id: 1,
            name: 'Agumon',
            href: 'https://digi-api.com/api/v1/digimon/1',
            image: 'https://digi-api.com/images/digimon/w/Agumon.png',
          },
          {
            id: 2,
            name: 'Airdramon',
            href: 'https://digi-api.com/api/v1/digimon/2',
            image: 'https://digi-api.com/images/digimon/w/Airdramon.png',
          },
        ],
        pageable: {
          currentPage: 0,
          elementsOnPage: 15,
          totalElements: 1488,
          totalPages: 99,
          previousPage: '',
          nextPage: 'https://digi-api.com/api/v1/digimon?field=Unknown&page=1&pageSize=15',
        },
      }),
    } as Response);

    const data = await getCatalogData(0, 15);
    expect(data.pageable?.elementsOnPage).toBe(15);
    expect(data.pageable?.totalPages).toBe(99);
  });

  it('returns correct current page', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => ({
        content: [
          {
            id: 1,
            name: 'Agumon',
            href: 'https://digi-api.com/api/v1/digimon/1',
            image: 'https://digi-api.com/images/digimon/w/Agumon.png',
          },
          {
            id: 2,
            name: 'Airdramon',
            href: 'https://digi-api.com/api/v1/digimon/2',
            image: 'https://digi-api.com/images/digimon/w/Airdramon.png',
          },
        ],
        pageable: {
          currentPage: 0,
          elementsOnPage: 15,
          totalElements: 1488,
          totalPages: 99,
          previousPage: '',
          nextPage: 'https://digi-api.com/api/v1/digimon?field=Unknown&page=1&pageSize=15',
        },
      }),
    } as Response);

    const data = await getCatalogData(0, 15);
    expect(data.pageable?.currentPage).toBe(0);
  });
});
