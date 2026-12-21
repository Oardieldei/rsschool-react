import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SearchElem from './SearchElem';

describe('SearchElem', () => {
  it('renders search input and button', () => {
    render(<SearchElem />);

    expect(screen.getByPlaceholderText('Search something...')).toBeInTheDocument();
    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('updates input value when typing', () => {
    render(<SearchElem />);

    const input = screen.getByPlaceholderText('Search something...');

    fireEvent.change(input, { target: { value: 'Minsk' } });

    expect(input).toHaveValue('Minsk');
  });

  it('calls onSearch with entered query on submit', () => {
    const onSearch = vi.fn();

    render(<SearchElem onSearch={onSearch} />);

    fireEvent.change(screen.getByPlaceholderText('Search something...'), {
      target: { value: 'Minsk' },
    });

    fireEvent.click(screen.getByRole('button'));

    expect(onSearch).toHaveBeenCalledWith('Minsk');
    expect(onSearch).toHaveBeenCalledTimes(1);
  });

  it('does not fail when onSearch is not provided', () => {
    render(<SearchElem />);

    fireEvent.change(screen.getByPlaceholderText('Search something...'), {
      target: { value: 'Minsk' },
    });

    fireEvent.click(screen.getByRole('button'));

    expect(screen.getByPlaceholderText('Search something...')).toHaveValue('Minsk');
  });
});
