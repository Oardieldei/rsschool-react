interface Field {
  id: number;
  name: string;
  href: string;
}

interface FilterResponse {
  content: {
    name: string;
    description: string;
    fields: Field[];
  };
  pageable: {
    currentPage: number;
    elementsOnPage: number;
    totalElements: number;
    totalPages: number;
    previousPage: string;
    nextPage: string;
  };
}

export async function getFilterValueList(
  filter: 'xAntibody' | 'attribute' | 'level',
): Promise<string[]> {
  if (filter === 'xAntibody') {
    return ['true', 'false'];
  }

  let nextUrl: string | null = `https://digi-api.com/api/v1/${filter}`;
  const allValues: string[] = [];

  while (nextUrl) {
    const response = await fetch(nextUrl);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const responseJson: FilterResponse = await response.json();
    const pageValues = responseJson.content.fields.map((item) => item.name);
    allValues.push(...pageValues);

    nextUrl = responseJson.pageable.nextPage;
  }

  return allValues;
}
