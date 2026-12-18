import type { DigimonDescription } from './DigimonDescription';
import type { DigimonEvolutions } from './DigimonEvolutions';
import type { DigimonField } from './DigimonField';
import type { DigimonSkill } from './DigimonSkill';

export interface Character {
  id: number;
  name: string;
  xAntibody: boolean;
  images: {
    href: string;
    transparent: boolean;
  }[];
  levels: {
    id: number;
    level: string;
  }[];
  types: {
    id: number;
    type: string;
  }[];
  attributes: {
    id: number;
    attribute: string;
  }[];
  fields: DigimonField[];
  releaseDate: string;
  descriptions: DigimonDescription[];
  skills: DigimonSkill[];
  priorEvolutions: DigimonEvolutions[];
  nextEvolutions: DigimonEvolutions[];
}
