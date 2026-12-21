import { getCharacter } from './characterApi';

describe('getCharacter', () => {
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

    await expect(getCharacter('20')).rejects.toThrow('HTTP Error: 500');
  });

  it('returns parsed data', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => ({
        id: 1,
        name: 'Agumon',
        xAntibody: false,
        images: [],
        levels: [
          {
            id: 4,
            level: 'Child',
          },
        ],
        types: [
          {
            id: 1,
            type: 'Reptile',
          },
        ],
        attributes: [],
        fields: [
          {
            id: 8,
            field: 'Deep Savers',
            image: 'https://digi-api.com/images/etc/fields/Deep_Savers.png',
          },
        ],
        releaseDate: '1997',
        descriptions: [],
        skills: [],
        priorEvolutions: [],
        nextEvolutions: [],
      }),
    } as Response);

    const data = await getCharacter('1');
    expect(data.name).toBe('Agumon');
    expect(data.id).toBe(1);
    expect(data.fields[0].field).toBe('Deep Savers');
  });

  it('returns correct data types', async () => {
    vi.mocked(fetch).mockResolvedValue({
      ok: true,
      json: async () => ({
        id: 1,
        name: 'Agumon',
        xAntibody: false,
        images: [],
        levels: [
          {
            id: 4,
            level: 'Child',
          },
        ],
        types: [
          {
            id: 1,
            type: 'Reptile',
          },
        ],
        attributes: [],
        fields: [
          {
            id: 8,
            field: 'Deep Savers',
            image: 'https://digi-api.com/images/etc/fields/Deep_Savers.png',
          },
        ],
        releaseDate: '1997',
        descriptions: [],
        skills: [],
        priorEvolutions: [],
        nextEvolutions: [],
      }),
    } as Response);

    const data = await getCharacter('1');
    expect(data.id).toEqual(expect.any(Number));
    expect(data.name).toEqual(expect.any(String));
    expect(data.releaseDate).toEqual(expect.any(String));
    expect(data.xAntibody).toEqual(expect.any(Boolean));
    expect(data.levels).toEqual(expect.any(Array));
    expect(data.images).toEqual(expect.any(Array));
    expect(data.types).toEqual(expect.any(Array));
    expect(data.attributes).toEqual(expect.any(Array));
    expect(data.fields).toEqual(expect.any(Array));
    expect(data.descriptions).toEqual(expect.any(Array));
    expect(data.skills).toEqual(expect.any(Array));
    expect(data.priorEvolutions).toEqual(expect.any(Array));
    expect(data.nextEvolutions).toEqual(expect.any(Array));
  });
});
