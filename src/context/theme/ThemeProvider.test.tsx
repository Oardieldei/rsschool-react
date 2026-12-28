import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useContext } from 'react';
import { ThemeProvider } from './ThemeProvider';
import { ThemeContext } from './ThemeContext';

const ThemeConsumer = () => {
  const context = useContext(ThemeContext);

  if (!context) return null;

  return (
    <>
      <span data-testid="theme">{context.theme}</span>
      <button onClick={context.toggleTheme}>Toggle theme</button>
    </>
  );
};

describe('ThemeProvider', () => {
  afterEach(() => {
    cleanup();
    delete document.documentElement.dataset.theme;
  });

  it('provides light theme by default', () => {
    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('theme')).toHaveTextContent('light');
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });

  it('cycles through all themes when toggleTheme is called', () => {
    render(
      <ThemeProvider>
        <ThemeConsumer />
      </ThemeProvider>,
    );

    const button = screen.getByRole('button', { name: 'Toggle theme' });

    fireEvent.click(button);

    expect(screen.getByTestId('theme')).toHaveTextContent('red');
    expect(document.documentElement).toHaveAttribute('data-theme', 'red');

    fireEvent.click(button);

    expect(screen.getByTestId('theme')).toHaveTextContent('dark');
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');

    fireEvent.click(button);

    expect(screen.getByTestId('theme')).toHaveTextContent('light');
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });

  it('renders children', () => {
    render(
      <ThemeProvider>
        <p>Test content</p>
      </ThemeProvider>,
    );

    expect(screen.getByText('Test content')).toBeInTheDocument();
  });
});
