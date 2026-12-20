import { DEFAULT_THEME } from './theme.default';
import { DARK_THEME } from './theme.dark';
import { COSMIC_THEME } from './theme.cosmic';
import { CORPORATE_THEME } from './theme.corporate';

export type ThemeName = 'default' | 'dark' | 'cosmic' | 'corporate';

export const THEMES: Record<ThemeName, any> = {
  default: DEFAULT_THEME,
  dark: DARK_THEME,
  cosmic: COSMIC_THEME,
  corporate: CORPORATE_THEME,
};

export const THEME_OPTIONS: { value: ThemeName; name: string }[] = [
  { value: 'default', name: 'Light' },
  { value: 'dark', name: 'Dark' },
  { value: 'cosmic', name: 'Cosmic' },
  { value: 'corporate', name: 'Corporate' },
];

export function getThemeOptions(name: ThemeName): any {
  return THEMES[name] ?? DEFAULT_THEME;
}
