import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

/**
 * Light and dark theme.
 *
 * The palette lives in index.css as CSS variables, so the theme is a single
 * attribute on <html>: `data-theme` drives the app's own styles and
 * `data-bs-theme` lets Bootstrap (cards, modals, dropdowns, inputs) follow the
 * same choice. The choice is remembered in localStorage and starts from the
 * system preference the first time.
 */

const STORAGE_KEY = 'app-theme';
const ThemeContext = createContext({ theme: 'light', isDark: false, setTheme: () => {}, toggleTheme: () => {} });

const readStoredTheme = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch (error) {
    /* private mode, fall through to the system preference */
  }
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark';
  return 'light';
};

export const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState(readStoredTheme);

  const setTheme = useCallback((next) => {
    setThemeState(next === 'dark' ? 'dark' : 'light');
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-bs-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0e1116' : '#ffffff');
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
      /* private mode, nothing to remember */
    }
  }, [theme]);

  const value = useMemo(
    () => ({ theme, isDark: theme === 'dark', setTheme, toggleTheme }),
    [theme, setTheme, toggleTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => useContext(ThemeContext);
export default ThemeContext;
