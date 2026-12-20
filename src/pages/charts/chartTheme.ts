import type { ThemeName } from '../../theme';

interface PaletteVars {
  primary: string;
  success: string;
  info: string;
  warning: string;
  danger: string;
  primaryLight: string;
  successLight: string;
  infoLight: string;
  warningLight: string;
  dangerLight: string;
  fgText: string;
  bg: string;
}

const SHARED = {
  primaryLight: '#598bff',
  successLight: '#2ce69b',
  infoLight: '#42aaff',
  warningLight: '#ffc94d',
  dangerLight: '#ff708d',
  fgText: '#1a2138',
  bg: '#ffffff',
};

const PALETTES: Record<ThemeName, PaletteVars> = {
  default: {
    ...SHARED,
    primary: '#3366ff',
    success: '#00d68f',
    info: '#0095ff',
    warning: '#ffaa00',
    danger: '#ff3d71',
  },
  dark: {
    ...SHARED,
    fgText: '#ffffff',
    bg: '#222b45',
    primary: '#3366ff',
    success: '#00d68f',
    info: '#0095ff',
    warning: '#ffaa00',
    danger: '#ff3d71',
  },
  cosmic: {
    ...SHARED,
    primaryLight: '#b18aff',
    fgText: '#ffffff',
    bg: '#323259',
    primary: '#a16eff',
    success: '#00d68f',
    info: '#0095ff',
    warning: '#ffaa00',
    danger: '#ff3d71',
  },
  corporate: {
    ...SHARED,
    primary: '#73a1ff',
    success: '#5dcfe3',
    info: '#ba7fec',
    warning: '#ffa36b',
    danger: '#ff6b83',
  },
};

/**
 * The React theme options carry chart-specific variable groups but not the
 * top-level palette variables from Nebular's JS themes. Merge those back in so
 * the ported chart option builders can read `colors.primary` etc. exactly like
 * the Angular components did.
 */
export function getChartVariables(theme: ThemeName, themeOptions: any): any {
  return {
    ...PALETTES[theme],
    ...(themeOptions?.variables ?? {}),
  };
}

/** Nebular NbColorHelper.hexToRgbA, reproduced with the original formula. */
export function hexToRgbA(hex: string, alpha: number): string {
  let c: any;
  if (/^#([A-Fa-f0-9]{3}){1,2}$/.test(hex)) {
    c = hex.substring(1).split('');
    if (c.length === 3) {
      c = [c[0], c[0], c[1], c[1], c[2], c[2]];
    }
    c = '0x' + c.join('');
    return 'rgba(' + [(c >> 16) & 255, (c >> 8) & 255, c & 255].join(',') + ',' + alpha + ')';
  }
  throw new Error('Bad Hex');
}
