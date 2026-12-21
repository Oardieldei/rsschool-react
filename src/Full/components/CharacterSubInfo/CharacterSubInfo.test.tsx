import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import CharacterSubInfo from './CharacterSubInfo';

const dataLevels = [
  {
    id: 1,
    level: 'right level',
  },
];

const dataFields = [
  {
    id: 1,
    field: 'right field',
    image: 'https://digi-api.com/logo.png',
  },
  {
    id: 2,
    field: 'another right field',
    image: 'https://digi-api.com/logo.png',
  },
];

const dataEvolutions = [
  {
    id: 1,
    digimon: 'right digimon',
    image: 'https://digi-api.com/logo.png',
  },
  {
    id: 2,
    digimon: 'another right digimon',
    image: 'https://digi-api.com/logo.png',
  },
];

describe('SearchElem', () => {
  it('renders text items', () => {
    render(<CharacterSubInfo title={`Levels`} data={dataLevels} />);

    expect(screen.getByRole('paragraph')).toHaveTextContent('Levels:');
    expect(screen.getByText('right level')).toBeInTheDocument();
  });

  it('renders fields', () => {
    render(<CharacterSubInfo title={`Fields`} data={dataFields} />);

    expect(screen.getByRole('paragraph')).toHaveTextContent('Fields:');
    expect(screen.getByText('right field')).toBeInTheDocument();
    expect(screen.getByText('another right field')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Field right field' })).toHaveAttribute(
      'src',
      'https://digi-api.com/logo.png',
    );
    expect(screen.getByRole('img', { name: 'Field another right field' })).toHaveAttribute(
      'src',
      'https://digi-api.com/logo.png',
    );
  });

  it('renders evolutions', () => {
    render(<CharacterSubInfo title={`Next evolutions`} data={dataEvolutions} />);

    expect(screen.getByRole('paragraph')).toHaveTextContent('Next evolutions:');
    expect(screen.getByText('right digimon')).toBeInTheDocument();
    expect(screen.getByText('another right digimon')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Digimon right digimon' })).toHaveAttribute(
      'src',
      'https://digi-api.com/logo.png',
    );
    expect(screen.getByRole('img', { name: 'Digimon another right digimon' })).toHaveAttribute(
      'src',
      'https://digi-api.com/logo.png',
    );
  });
});
