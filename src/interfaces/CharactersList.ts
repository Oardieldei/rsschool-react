import type { ContentItem } from './ContentItem';

export interface CharactersList {
  content: ContentItem[];
  pageable: {
    currentPage: number;
    elementsOnPage: number;
    totalElements: number;
    totalPages: number;
    previousPage: string;
    nextPage: string;
  };
}
