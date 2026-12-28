import { describe, expect, it } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { useTheme } from './useTheme';
import { ThemeProvider } from '../context/theme/ThemeProvider';

describe('useTheme', () => {
  it('returns theme context', () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: ThemeProvider,
    });

    expect(result.current.theme).toBe('light');
    expect(typeof result.current.toggleTheme).toBe('function');
  });

  it('throws error when used outside ThemeProvider', () => {
    expect(() => renderHook(() => useTheme())).toThrow('No theme!');
  });

  it('changes theme when toggleTheme is called', () => {
    const { result } = renderHook(() => useTheme(), {
      wrapper: ThemeProvider,
    });

    act(() => {
      result.current.toggleTheme();
    });

    expect(result.current.theme).toBe('red');
  });
});
