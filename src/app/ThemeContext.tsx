import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { getThemeOptions, THEMES, type ThemeName } from '../theme';

interface ThemeContextValue {
  theme: ThemeName;
  themeOptions: any;
  changeTheme: (theme: ThemeName) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<ThemeName>('default');

  useEffect(() => {
    const body = document.body;
    (Object.keys(THEMES) as ThemeName[]).forEach((name) => body.classList.remove(`nb-theme-${name}`));
    body.classList.add(`nb-theme-${theme}`);
  }, [theme]);

  const value: ThemeContextValue = {
    theme,
    themeOptions: getThemeOptions(theme),
    changeTheme: (name) => setTheme(name),
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
