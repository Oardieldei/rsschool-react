import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import DigimonDescriptionElem from './DigimonDescriptionElem';

const testDescriptions = [
  {
    origin: 'book',
    language: 'en_us',
    description: 'right description',
  },
  {
    origin: 'dreams',
    language: 'ru_ru',
    description: 'wrong description',
  },
];

const testBadDescription = [
  {
    origin: 'book',
    language: 'ch_ch',
    description: 'wrong description',
  },
  {
    origin: 'dreams',
    language: 'ru_ru',
    description: 'also wrong description',
  },
];

describe('SearchElem', () => {
  it('renders description', () => {
    render(<DigimonDescriptionElem descriptions={testDescriptions} />);

    expect(screen.getByRole('paragraph')).toBeInTheDocument();
  });

  it('renders right description', () => {
    render(<DigimonDescriptionElem descriptions={testDescriptions} />);

    expect(screen.getByRole('paragraph')).toHaveTextContent('right description');
  });

  it('shows No description if no right description', () => {
    render(<DigimonDescriptionElem descriptions={testBadDescription} />);

    expect(screen.getByRole('paragraph')).toHaveTextContent('No description');
  });
});
